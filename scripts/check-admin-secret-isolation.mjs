#!/usr/bin/env node
/** Verify public pages still serve when admin JWT configuration is broken. */
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const cases = [
  { label: "missing JWT_SECRET", jwt: "" },
  { label: "mismatched admin secrets", jwt: "different-local-check-secret-000000000000" },
];

for (let index = 0; index < cases.length; index += 1) {
  const check = cases[index];
  const port = 49152;
  const child = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      env: {
        ...process.env,
        NODE_ENV: "production",
        VERCEL_ENV: "",
        JWT_SECRET: check.jwt,
        SESSION_SECRET: "local-check-session-secret-000000000000000000",
        PORT: String(port),
      },
      stdio: "ignore",
    }
  );

  try {
    let response;
    for (let attempt = 0; attempt < 40; attempt += 1) {
      if (child.exitCode !== null) throw new Error(`next start exited with ${child.exitCode}`);
      try {
        response = await fetch(`http://127.0.0.1:${port}/`);
        break;
      } catch {
        await delay(250);
      }
    }
    if (!response) throw new Error("server did not become ready");
    if (response.status !== 200) {
      throw new Error(`expected GET / to return 200, received ${response.status}`);
    }
    console.log(`✓ GET / returns 200 with ${check.label}`);

    const login = await fetch(`http://127.0.0.1:${port}/admin/login`);
    if (login.status !== 200) {
      throw new Error(`expected GET /admin/login to return 200, received ${login.status}`);
    }
    const bff = await fetch(`http://127.0.0.1:${port}/api/admin/projects`);
    if (bff.status !== 503) {
      throw new Error(`expected GET /api/admin/projects to return 503, received ${bff.status}`);
    }
    console.log(`✓ GET /admin/login returns 200 and the admin BFF returns 503 with ${check.label}`);
  } finally {
    child.kill("SIGTERM");
    await Promise.race([
      new Promise((resolve) => child.once("exit", resolve)),
      delay(3000),
    ]);
    if (child.exitCode === null) child.kill("SIGKILL");
  }
}
