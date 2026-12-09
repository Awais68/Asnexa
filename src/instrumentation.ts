/** Validates the server environment before the instance serves requests. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./pf/lib/env");
  }
}
