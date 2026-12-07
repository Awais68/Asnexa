import { env } from "./config/env";
import { connectDB } from "./config/database";
import { createApp } from "./app";

async function start() {
  await connectDB();
  console.log(
    `[auth] login throttle store: ${env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN ? "upstash" : "memory"}` +
      ` (BFF client IP forwarding ${env.BFF_SHARED_SECRET ? "on" : "off"})`
  );
  createApp().listen(env.PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${env.PORT}`);
  });
}

start();
