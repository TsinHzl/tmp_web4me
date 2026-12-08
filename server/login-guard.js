/**
 * 进程内登录限速：同一来源连续失败达到阈值后锁定一段时间。
 * 重启即清空，符合「防随手尝试」而非「长期防渗透」的定位。
 */
export class LoginGuard {
  constructor({ maxFailures, lockMs }) {
    this.maxFailures = maxFailures;
    this.lockMs = lockMs;
    this.state = new Map();
  }

  #entry(key, now) {
    const existing = this.state.get(key);
    if (!existing) return { failures: 0, lockedUntil: 0 };
    // 只有确实锁定过且锁定期已结束才重置计数；未锁定过的失败记录继续累加。
    if (existing.lockedUntil > 0 && now >= existing.lockedUntil) {
      return { failures: 0, lockedUntil: 0 };
    }
    return existing;
  }

  isLocked(key, now = Date.now()) {
    const entry = this.state.get(key);
    return Boolean(entry && now < entry.lockedUntil);
  }

  recordFailure(key, now = Date.now()) {
    const entry = this.#entry(key, now);
    const failures = entry.failures + 1;
    const lockedUntil = failures >= this.maxFailures ? now + this.lockMs : entry.lockedUntil;
    const next = { failures, lockedUntil };
    this.state.set(key, next);
    return next;
  }

  recordSuccess(key) {
    this.state.delete(key);
  }

  /** 清理已过期且无失败记录的条目，避免长期运行时 Map 无界增长。 */
  sweep(now = Date.now()) {
    for (const [key, entry] of this.state) {
      if (now >= entry.lockedUntil && entry.failures === 0) this.state.delete(key);
    }
  }
}