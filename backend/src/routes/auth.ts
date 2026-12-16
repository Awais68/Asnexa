import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { safeEqual } from "../utils/credentials";
import { createLoginStore } from "../utils/loginStore";
import { LoginThrottle } from "../utils/loginThrottle";
import { clientIp } from "../utils/clientIp";

export type AuthOptions = {
  throttle?: LoginThrottle;
  /** Waits out the account delay; replaced in tests. */
  sleep?: (ms: number) => Promise<void>;
};

const sleepFor = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function defaultLoginThrottle() {
  return new LoginThrottle(
    createLoginStore({ url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN })
  );
}

function accountKey(name: unknown) {
  return typeof name === "string" ? name.trim().toLowerCase().slice(0, 100) : "";
}

export function createAuthRouter(options: AuthOptions = {}) {
  const throttle = options.throttle ?? defaultLoginThrottle();
  const sleep = options.sleep ?? sleepFor;
  const router = Router();

  router.post("/login", async (req: Request, res: Response) => {
    const { name, password } = req.body ?? {};
    const ip = clientIp(req, env.BFF_SHARED_SECRET);
    const account = accountKey(name);

    try {
      const wait = await throttle.ipRetryAfterMs(ip);
      if (wait > 0) {
        res.setHeader("Retry-After", String(Math.ceil(wait / 1000)));
        res.status(429).json({ error: "Too many login attempts. Try again later." });
        return;
      }

      const delay = await throttle.accountDelayMs(account);
      if (delay > 0) await sleep(delay);

      // Both checks always run so the response time does not reveal which one failed.
      const nameOk = safeEqual(name, env.ADMIN_NAME);
      const passwordOk = safeEqual(password, env.ADMIN_PASSWORD);

      if (!(nameOk && passwordOk)) {
        const { ipFailures, accountFailures, lockMs } = await throttle.fail(ip, account);
        // Never log the submitted name or password.
        console.warn(
          `[auth] failed admin login from ${ip} (ip failures: ${ipFailures}, account failures: ${accountFailures})` +
            (lockMs > 0 ? `; ip locked for ${Math.ceil(lockMs / 1000)}s` : "")
        );
        res.status(401).json({ error: "Invalid credentials" });
        return;
      }

      await throttle.succeed(ip, account);
    } catch (err) {
      // The throttle store is unreachable: refuse rather than log in unthrottled.
      console.error("[auth] login throttle unavailable, refusing login", {
        name: err instanceof Error ? err.name : "UnknownError",
      });
      res.status(503).json({ error: "Login is temporarily unavailable. Try again shortly." });
      return;
    }

    const token = jwt.sign({ name: env.ADMIN_NAME }, env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, admin: { name: env.ADMIN_NAME } });
  });

  router.get("/verify", (req: Request, res: Response) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      res.status(401).json({ valid: false });
      return;
    }

    const token = header.split(" ")[1];
    try {
      const decoded = jwt.verify(token, env.JWT_SECRET);
      res.json({ valid: true, admin: decoded });
    } catch {
      res.status(401).json({ valid: false });
    }
  });

  return router;
}
