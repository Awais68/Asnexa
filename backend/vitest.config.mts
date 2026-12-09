import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    // config/env.ts exits the process on invalid env, so tests provide a
    // complete one. dotenv never overrides variables that are already set, so
    // a local .env cannot leak real credentials into the run; empty strings
    // count as unset for the optional ones.
    env: {
      NODE_ENV: "test",
      MONGODB_URI: "mongodb://127.0.0.1:1/test-never-connected",
      ADMIN_NAME: "Test Admin",
      ADMIN_PASSWORD: "test-password",
      JWT_SECRET: "test-secret-that-is-at-least-32-characters-long",
      EMAIL_USER: "",
      EMAIL_PASSWORD: "",
      EMAIL_FROM: "",
      CLOUDINARY_CLOUD_NAME: "",
      CLOUDINARY_API_KEY: "",
      CLOUDINARY_API_SECRET: "",
      UPSTASH_REDIS_REST_URL: "",
      UPSTASH_REDIS_REST_TOKEN: "",
      BFF_SHARED_SECRET: "test-bff-secret-that-is-at-least-32-chars",
      // Trailing slash checks that origins are normalised.
      CORS_ORIGINS: "https://awaisniaz.online/, https://www.awaisniaz.online",
    },
  },
});
