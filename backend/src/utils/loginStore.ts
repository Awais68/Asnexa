/**
 * Counter storage for the login throttle: Upstash Redis (REST) when it is
 * configured, otherwise this process's memory. Every method may throw for
 * Upstash; callers must treat a throw as "deny", never as "allow".
 */

export interface LoginStore {
  readonly kind: "upstash" | "memory";
  /** Adds one to `key` and (re)sets its expiry; returns the new value. */
  incr(key: string, ttlMs: number): Promise<number>;
  /** Current numeric value of `key`, 0 when unset. */
  get(key: string): Promise<number>;
  /** Sets `key` to expire `ttlMs` from now. */
  setFor(key: string, ttlMs: number): Promise<void>;
  /** Milliseconds until `key` expires, 0 when unset. */
  ttl(key: string): Promise<number>;
  del(...keys: string[]): Promise<void>;
}

export class MemoryLoginStore implements LoginStore {
  readonly kind = "memory";
  private readonly entries = new Map<string, { value: number; expiresAt: number }>();

  constructor(
    private readonly now: () => number = Date.now,
    private readonly maxKeys = 10_000
  ) {}

  private live(key: string) {
    const entry = this.entries.get(key);
    if (entry && entry.expiresAt <= this.now()) {
      this.entries.delete(key);
      return undefined;
    }
    return entry;
  }

  private put(key: string, value: number, ttlMs: number) {
    // Re-insert so Map order tracks recency for eviction.
    this.entries.delete(key);
    this.entries.set(key, { value, expiresAt: this.now() + ttlMs });
    while (this.entries.size > this.maxKeys) {
      this.entries.delete(this.entries.keys().next().value!);
    }
  }

  async incr(key: string, ttlMs: number) {
    const value = (this.live(key)?.value ?? 0) + 1;
    this.put(key, value, ttlMs);
    return value;
  }

  async get(key: string) {
    return this.live(key)?.value ?? 0;
  }

  async setFor(key: string, ttlMs: number) {
    this.put(key, 1, ttlMs);
  }

  async ttl(key: string) {
    const entry = this.live(key);
    return entry ? entry.expiresAt - this.now() : 0;
  }

  async del(...keys: string[]) {
    for (const key of keys) this.entries.delete(key);
  }
}

type Command = (string | number)[];

export class UpstashLoginStore implements LoginStore {
  readonly kind = "upstash";

  constructor(
    private readonly url: string,
    private readonly token: string,
    private readonly timeoutMs = 1500,
    private readonly fetchImpl: typeof fetch = fetch
  ) {}

  private async pipeline(commands: Command[]): Promise<unknown[]> {
    const res = await this.fetchImpl(`${this.url.replace(/\/+$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!res.ok) throw new Error(`Upstash responded ${res.status}`);
    const results = (await res.json()) as { result?: unknown; error?: string }[];
    if (!Array.isArray(results) || results.length !== commands.length) {
      throw new Error("Upstash returned an unexpected pipeline result");
    }
    return results.map((r) => {
      if (r.error) throw new Error(`Upstash error: ${r.error}`);
      return r.result;
    });
  }

  async incr(key: string, ttlMs: number) {
    const [value] = await this.pipeline([["INCR", key], ["PEXPIRE", key, ttlMs]]);
    return Number(value);
  }

  async get(key: string) {
    const [value] = await this.pipeline([["GET", key]]);
    return value == null ? 0 : Number(value);
  }

  async setFor(key: string, ttlMs: number) {
    await this.pipeline([["SET", key, 1, "PX", ttlMs]]);
  }

  async ttl(key: string) {
    const [ms] = await this.pipeline([["PTTL", key]]);
    // PTTL is -2 for a missing key and -1 for one without expiry.
    return Math.max(0, Number(ms));
  }

  async del(...keys: string[]) {
    if (keys.length) await this.pipeline([["DEL", ...keys]]);
  }
}

export function createLoginStore(config: { url?: string; token?: string }): LoginStore {
  return config.url && config.token
    ? new UpstashLoginStore(config.url, config.token)
    : new MemoryLoginStore();
}
