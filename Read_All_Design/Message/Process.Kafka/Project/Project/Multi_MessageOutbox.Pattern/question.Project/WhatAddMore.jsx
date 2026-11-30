🧠 What Is Still NOT Solved?

Even with:

✅ Outbox pattern

✅ Inbox pattern

✅ Kafka

✅ DLQ

✅ Replication

✅ Indexes

You still have a hidden scalability problem.

🚨 The Real Problem: Unbounded Table Growth

Your system continuously writes to:

outbox collection

inbox collection

DLQ topic

Over time:

Millions of records

Then hundreds of millions

Then billions

Your DB will grow forever.

Replication doesn’t fix that.
Indexes don’t fix that.

They only delay the problem.

📦 Example

Let’s say:

50k events per minute

That’s 3 million per hour

72 million per day

After 30 days:

👉 2+ BILLION inbox records

Even with indexing, queries will slow down.

🔥 Real Production Solution

You must implement Retention / Cleanup Strategy.

🟢 1️⃣ TTL Index (Best for Inbox)

If inbox only needed for duplicate prevention for 7 days:

inboxSchema.index(
  { processedAt: 1 },
  { expireAfterSeconds: 604800 } // 7 days
);


MongoDB will auto-delete old records.

This keeps table small.

🟢 2️⃣ Outbox Cleanup

After event is SENT:

Delete after X days

Or move to archive collection

Or batch delete

Example:

await Outbox.deleteMany({
  status: "SENT",
  createdAt: { $lt: someDate }
});

🟢 3️⃣ Kafka Retention Policy

Kafka also keeps messages based on:

Time retention

Size retention

You configure this on topic level.

🧠 Why This Is Important

Many engineers implement:

Outbox

Inbox

But forget:

“What happens after 6 months?”

That’s where real system design maturity shows.

🎯 Interview-Level Answer

If interviewer asks:

What challenges remain after implementing Outbox + Inbox?

You answer:

The major remaining challenge is storage growth and retention management. Since inbox and outbox tables continuously grow, we need TTL indexes or archival strategies to prevent database performance degradation over time.

🔥 That is senior-level thinking.

🚀 Now Let’s Push You One Level Higher

Imagine:

You added TTL to Inbox

But a duplicate message comes after TTL expiry

What happens?

Is your system still idempotent?

Think carefully.