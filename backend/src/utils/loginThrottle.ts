/**
 * Failed-login policy for admin login.
 *
 * - Per client IP: a hard lockout. After `ipFreeAttempts` failures each
 *   further failure locks the IP, starting at `ipBaseLockoutMs` and doubling
 *   up to `ipMaxLockoutMs`.
 * - Per account: never locked, only slowed. Each attempt waits
 *   `accountBaseDelayMs * 2^(failures-1)`, capped at `accountMaxDelayMs`, before
 *   the credentials are checked, so someone else's failures can delay the
 *   admin's login but never block it.
 *
 * A successful login clears both. Failure counts expire after `resetAfterMs`
 * without a new failure.
 */
import { LoginStore } from "./loginStore";

export type ThrottlePolicy = {
  ipFreeAttempts: number;
  ipBaseLockoutMs: number;
  ipMaxLockoutMs: number;
  accountBaseDelayMs: number;
  accountMaxDelayMs: number;
  resetAfterMs: number;
};

export const DEFAULT_POLICY: ThrottlePolicy = {
  ipFreeAttempts: 5,
  ipBaseLockoutMs: 60_000,
  ipMaxLockoutMs: 15 * 60_000,
  accountBaseDelayMs: 1000,
  accountMaxDelayMs: 10_000,
  resetAfterMs: 60 * 60_000,
};

const keys = {
  ipFailures: (ip: string) => `login:ip:${ip}:failures`,
  ipLock: (ip: string) => `login:ip:${ip}:lock`,
  accountFailures: (account: string) => `login:account:${account}:failures`,
};

export class LoginThrottle {
  readonly policy: ThrottlePolicy;

  constructor(
    readonly store: LoginStore,
    policy: Partial<ThrottlePolicy> = {}
  ) {
    this.policy = { ...DEFAULT_POLICY, ...policy };
  }

  /** Milliseconds until this IP may try again; 0 when it is not locked. */
  ipRetryAfterMs(ip: string) {
    return this.store.ttl(keys.ipLock(ip));
  }

  /** How long to hold this attempt for the account's earlier failures. */
  async accountDelayMs(account: string) {
    const failures = await this.store.get(keys.accountFailures(account));
    if (failures <= 0) return 0;
    const { accountBaseDelayMs, accountMaxDelayMs } = this.policy;
    return Math.min(accountMaxDelayMs, accountBaseDelayMs * 2 ** (failures - 1));
  }

  /** Records a failure; returns the IP's failure count and any new lockout in ms. */
  async fail(ip: string, account: string) {
    const { resetAfterMs, ipFreeAttempts, ipBaseLockoutMs, ipMaxLockoutMs } = this.policy;
    const [ipFailures, accountFailures] = await Promise.all([
      this.store.incr(keys.ipFailures(ip), resetAfterMs),
      this.store.incr(keys.accountFailures(account), resetAfterMs),
    ]);
    const over = ipFailures - ipFreeAttempts;
    let lockMs = 0;
    if (over > 0) {
      lockMs = Math.min(ipMaxLockoutMs, ipBaseLockoutMs * 2 ** (over - 1));
      await this.store.setFor(keys.ipLock(ip), lockMs);
    }
    return { ipFailures, accountFailures, lockMs };
  }

  succeed(ip: string, account: string) {
    return this.store.del(keys.ipFailures(ip), keys.ipLock(ip), keys.accountFailures(account));
  }
}
