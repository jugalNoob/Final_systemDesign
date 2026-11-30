⚙️ 5. Rate Limiter (Token Bucket Pattern)
📌 Used in:
API Gateway
login systems
✅ Node.js Pattern
class RateLimiter {
  constructor(limit, interval) {
    this.limit = limit;
    this.interval = interval;
    this.tokens = limit;
    this.lastRefill = Date.now();
  }

  allow() {
    const now = Date.now();

    if (now - this.lastRefill > this.interval) {
      this.tokens = this.limit;
      this.lastRefill = now;
    }

    if (this.tokens > 0) {
      this.tokens--;
      return true;
    }

    return false;
  }
}
