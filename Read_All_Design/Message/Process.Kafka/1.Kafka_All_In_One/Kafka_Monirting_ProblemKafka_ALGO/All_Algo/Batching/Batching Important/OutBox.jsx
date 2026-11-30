🔥 4️⃣ Connect with Outbox Pattern (IMPORTANT)

Right now you created Outbox in MongoDB.
Now build a worker:

// outbox.worker.js
import Outbox from "../models/OutBox.js";

async function pollOutbox() {
  const events = await Outbox.find({
    status: "PENDING",
    processAt: { $lte: new Date() },
  }).limit(50);

  for (const event of events) {
    addToBatch(event);
  }
}

// poll every 2 sec
setInterval(pollOutbox, 2000);
⚡ 5️⃣ Full Flow (THIS IS WHAT COMPANIES BUILD)
API (Idempotency + Transaction)
        ↓
MongoDB (User + Outbox)
        ↓
Outbox Worker
        ↓
Batching Layer 🔥
        ↓
Kafka Producer (partition by email)
        ↓
Kafka Topic (multi-partition)
        ↓
Consumers
🚨 6️⃣ Critical Improvements (don’t skip)
✅ 1. Mark events processed
await Outbox.updateMany(
  { _id: { $in: batchIds } },
  { status: "SENT" }
);
✅ 2. Handle failures → DLQ

If Kafka fails:

status = "FAILED"
retryCount++
✅ 3. Avoid memory explosion

Limit batch:

if (batch.length > 1000) flushBatch();
🎯 Interview-Level Explanation

If interviewer sees your code and asks:

👉 “How do you optimize Kafka producer?”

Say:

“I use batching to send multiple messages in a single request, combine it with compression and idempotent producer, and partition messages using a key like email to maintain ordering while scaling throughput.”