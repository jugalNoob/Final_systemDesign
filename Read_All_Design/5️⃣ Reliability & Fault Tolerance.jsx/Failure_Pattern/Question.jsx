| Pattern                 | Main problem it solves         |
| ----------------------- | ------------------------------ |
| **Retry**               | Temporary failure              |
| **Exponential Backoff** | Don't retry too quickly        |
| **Jitter**              | Prevent retry traffic spikes   |
| **Timeout**             | Service takes too long         |
| **Circuit Breaker**     | Stop calling a failing service |
| **Failover**            | Primary service/server is down |
| **DLQ**                 | Message repeatedly fails       |
| **Graceful Shutdown**   | Safely stop the server         |

1. Retry

Problem: Request fails temporarily.

Example:

API → Database
       ❌
       ↓
     Retry
       ↓
       ✅

Use when the failure may be temporary.

Example:

async function retry(fn, attempts = 3) {
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === attempts) throw error;
    }
  }
}
2. Exponential Backoff + Jitter

Don't retry immediately:

Retry 1 → immediately
Retry 2 → immediately
Retry 3 → immediately

Instead:

Retry 1 → 100ms
Retry 2 → 200ms
Retry 3 → 400ms
Retry 4 → 800ms

Jitter adds randomness:

100ms + random
200ms + random
400ms + random

This prevents many servers from retrying at exactly the same time.

3. Circuit Breaker

Problem: Another service is continuously failing.

Without Circuit Breaker:

Your API
   ↓
Payment API ❌
   ↓
retry
   ↓
Payment API ❌
   ↓
retry
   ↓
Payment API ❌

You keep wasting resources.

Circuit breaker:

CLOSED
  ↓ failures
OPEN
  ↓
Don't call failing service
  ↓
wait
  ↓
HALF-OPEN
  ↓
test request
  ↓
success → CLOSED
failure → OPEN
4. Timeout / Abort Timeout

Your request shouldn't wait forever.

Your API
   ↓
External API
   ↓
waiting...
   ↓
waiting...
   ↓
waiting...

Set timeout:

0s ───────── 5s
              ↓
           TIMEOUT
              ↓
          Abort request

In Node.js, commonly:

const controller = new AbortController();


setTimeout(() => {
  controller.abort();
}, 5000);
5. Failover

Problem: Main server/service is unavailable.

              ┌→ Server A ❌
Request ──────┤
              └→ Server B ✅

Server B becomes the backup.

Example:

Primary DB
    ↓
   ❌
    ↓
Replica / Backup
    ↓
   ✅
6. DLQ — Dead Letter Queue

Your folder says DQL, but normally this is DLQ = Dead Letter Queue.

Useful with Kafka, RabbitMQ, BullMQ, etc.

Example:

Message
   ↓
Worker
   ↓
❌
   ↓
Retry 1
   ↓
❌
   ↓
Retry 2
   ↓
❌
   ↓
DLQ

The DLQ stores messages that couldn't be processed successfully after the allowed retries.

Then you can inspect them from your dashboard.

7. Graceful Shutdown

Problem: Server needs to stop without losing active work.

Bad shutdown:

Request ──────→ Server
                   ↓
                 💥 kill

The request may be lost.

Graceful shutdown:

SIGTERM
   ↓
Stop accepting new requests
   ↓
Finish existing requests
   ↓
Finish/close workers
   ↓
Close DB connections
   ↓
Close Redis
   ↓
Server exits

Very important in Docker/Kubernetes.

How they work together

For a real backend, you can combine them:

                Request
                   ↓
                Timeout
                   ↓
            Call External API
                   ↓
              ┌────┴────┐
              │         │
           Success    Failure
              │         │
              │       Retry
              │         ↓
              │   Exponential
              │    Backoff
              │         ↓
              │    Still failing?
              │         ↓
              │    Circuit Breaker
              │         ↓
              │       Open
              │
              ↓
           Response

And for asynchronous processing:

Producer
   ↓
Queue
   ↓
Worker
   ↓
Failure
   ↓
Retry
   ↓
Exponential Backoff + Jitter
   ↓
Still failing
   ↓
DLQ
   ↓
Dashboard / Manual Retry