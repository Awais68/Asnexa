import { env } from "./config/env";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import path from "path";
import mongoose from "mongoose";
import { errorHandler } from "./middleware/errorHandler";

import { AuthOptions, createAuthRouter } from "./routes/auth";
import projectRoutes from "./routes/projects";
import blogRoutes from "./routes/blog";
import serviceRoutes from "./routes/services";
import messageRoutes from "./routes/messages";
import skillRoutes from "./routes/skills";
import experienceRoutes from "./routes/experience";
import uploadRoutes from "./routes/upload";
import leadRoutes from "./routes/leads";

/** Builds the Express app; index.ts connects the DB and listens. */
/** True when Mongo is connected and answers a ping within 2s. */
async function pingDb(): Promise<boolean> {
  let timer: NodeJS.Timeout | undefined;
  try {
    const db = mongoose.connection.db;
    if (mongoose.connection.readyState !== 1 || !db) throw new Error("not connected");
    await Promise.race([
      db.admin().ping(),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("ping timed out")), 2000);
      }),
    ]);
    return true;
  } catch (err) {
    console.error("Database ping failed", {
      name: err instanceof Error ? err.name : "UnknownError",
    });
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export function createApp(options: { auth?: AuthOptions } = {}) {
  const app = express();

  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
  app.use(compression());
  // Only the public site calls this API from a browser; admin calls arrive
  // server-to-server from the Next BFF with a Bearer token, so no browser ever
  // needs credentialed cross-origin requests. That is also why matching
  // preview deployments by pattern is safe: they only read public data.
  app.use(
    cors({
      origin: [...env.CORS_ORIGINS, env.CORS_ORIGIN_PATTERN],
      credentials: false,
    })
  );
  // Uploads are multipart (multer has its own limit); every JSON or form body
  // is small, so anything bigger is rejected with a 413 before any route runs.
  app.use(express.json({ limit: "100kb" }));
  app.use(express.urlencoded({ extended: true, limit: "100kb" }));
  // Request logs are noise in tests.
  if (env.NODE_ENV !== "test") app.use(morgan("short"));

  // Render terminates TLS at one proxy hop. Without this, req.ip is that proxy's
  // address for every visitor, so each rate limiter below becomes one global
  // bucket shared by the whole internet.
  app.set("trust proxy", 1);

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use("/api/auth", authLimiter);

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use("/api/messages", contactLimiter);

  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use("/api/", apiLimiter);

  // Files uploaded before the image allowlist (e.g. SVG) may still be here;
  // a sandboxing CSP stops any of them from running script on this origin.
  app.use(
    "/uploads",
    express.static(path.join(__dirname, "../uploads"), {
      setHeaders: (res) => {
        res.setHeader("Content-Security-Policy", "default-src 'none'; sandbox");
      },
    })
  );

  app.use("/api/auth", createAuthRouter(options.auth));
  app.use("/api/projects", projectRoutes);
  app.use("/api/blog", blogRoutes);
  app.use("/api/services", serviceRoutes);
  app.use("/api/messages", messageRoutes);
  app.use("/api/skills", skillRoutes);
  app.use("/api/experience", experienceRoutes);
  app.use("/api/upload", uploadRoutes);
  app.use("/api/leads", leadRoutes);

  app.get("/", (_req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Awais Niaz — Backend is Live</title>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #0d0f12;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        color: #e5e7eb;
      }
      .card {
        text-align: center;
        max-width: 520px;
        padding: 48px 40px;
        border-radius: 16px;
        border: 1px solid #2a2d35;
        background: #16181d;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
      }
      .emoji { font-size: 64px; line-height: 1; }
      h1 { font-size: 28px; margin: 20px 0 8px; color: #7c6cff; }
      p { font-size: 15px; line-height: 1.6; color: #9ca3af; }
      p strong { color: #ffb454; }
      .divider {
        width: 48px; height: 3px; margin: 20px auto; border-radius: 2px;
        background: linear-gradient(90deg, #7c6cff, #ffb454);
      }
      .footer { margin-top: 20px; font-size: 13px; color: #6b7280; }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="emoji">🎉</div>
      <h1>Congratulations!</h1>
      <div class="divider"></div>
      <p><strong>Awais's portfolio is live.</strong></p>
      <p>Backend is connected. ✅</p>
      <p>Thank you for your visit. 🙏</p>
      <p class="footer">— Awais Niaz · Full-Stack Developer &amp; AI Agent Engineer</p>
    </div>
  </body>
</html>`);
  });

  // Liveness: 200 whenever the process can answer, so Render never restarts a
  // healthy process over a database blip. The db field is informational.
  app.get("/api/health", async (_req, res) => {
    res.json({ status: "ok", db: (await pingDb()) ? "ok" : "down", timestamp: new Date().toISOString() });
  });

  // Readiness: 503 while Mongo is unreachable, for monitors and load balancers
  // that should stop sending traffic rather than restart the service.
  app.get("/api/ready", async (_req, res) => {
    const timestamp = new Date().toISOString();
    if (await pingDb()) res.json({ status: "ready", db: "ok", timestamp });
    else res.status(503).json({ status: "not_ready", db: "down", timestamp });
  });

  app.use(errorHandler);

  return app;
}
