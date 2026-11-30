🚀 1️⃣ Proper Retry Queue (with Backoff)
🔥 Problem in your current consumer

Right now:

throw err;

👉 This causes:

same message reprocessed immediately
partition gets blocked
lag increases
✅ Solution: Retry via Kafka (not immediate retry)
Flow:
Consumer FAIL
   ↓
Increase retryCount
   ↓
Delay (backoff)
   ↓
Send back to Kafka (retry topic)
🧠 Retry Logic Design
retryCount < 3 → retry topic
retryCount >= 3 → DLQ
⚡ Code: Retry Producer
// retry.producer.js
import { sendMessage } from "../producer/login.producer.js";

export async function sendToRetry(event, retryCount) {
  const delay = Math.pow(2, retryCount) * 1000; // 2s, 4s, 8s

  const retryEvent = {
    ...event,
    retryCount,
    processAt: Date.now() + delay,
  };

  await sendMessage("signup_retry", retryEvent);
}