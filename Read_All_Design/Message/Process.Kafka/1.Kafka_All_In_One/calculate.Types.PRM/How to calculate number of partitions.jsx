Excellent 🔥
This is a very common Kafka system design interview question.

You’re asking:

How to calculate number of partitions in Kafka?

Let’s break it step-by-step.

We’re talking about Apache Kafka.

✅ 1️⃣ Why Partitions Matter

Partitions decide:

Parallelism

Throughput

Consumer scaling

Ordering guarantees

More partitions = more parallel processing
But too many partitions = overhead

🧮 2️⃣ Core Formula (Throughput-Based)

First calculate required throughput.

Required Partitions =
  Max( Producer Throughput Requirement / Per-Partition Throughput,
       Consumer Throughput Requirement / Per-Consumer Capacity )

🧠 3️⃣ Step-by-Step Calculation
Step 1️⃣ — Calculate Incoming Load

Example:

100,000 messages per minute

100,000 / 60 = 1,667 messages/sec


Message size = 2KB

1,667 × 2KB = ~3.3 MB/sec

Step 2️⃣ — Know Per-Partition Capacity

Typical safe per-partition throughput:

5–10 MB/sec

Let’s assume:

1 partition handles 5 MB/sec safely.

Step 3️⃣ — Calculate Producer-Based Partitions
3.3 MB/sec / 5 MB/sec ≈ 0.66


So 1 partition is enough from producer side.

🧵 4️⃣ Consumer-Based Calculation (Very Important)

Now check consumer processing.

If:

1 consumer processes 500 messages/sec

You need:

1,667 / 500 = 3.3


So minimum 4 consumers.

Since:

Max parallel consumers = number of partitions

You need at least:

👉 4 partitions

🎯 Final Answer

Even though producer needs 1 partition,
consumer scaling needs 4 partitions.

So choose:

👉 4 partitions (or maybe 6 for future growth)

🔥 5️⃣ Growth Planning Rule

Always add 30–50% buffer.

If calculation says 4 → choose 6 or 8.

Why?

Increasing partitions later breaks key ordering.

📦 6️⃣ Storage-Based Calculation (If Retention Matters)

If:

Retention = 7 days
Daily data = 100 GB

Total = 700 GB

If 1 partition can safely handle 200 GB:

700 / 200 = 3.5


So at least 4 partitions.

🏗 7️⃣ Simple Rule-of-Thumb Method

For medium systems:

<5k msg/sec → 3–6 partitions

5k–50k msg/sec → 6–24 partitions

50k+ msg/sec → 24+

Large companies use:

50–200 partitions per topic.

⚡ 8️⃣ Things That Limit Partitions

Too many partitions cause:

More open file handles

More memory usage

More leader election time

Slower rebalance

So don’t overdo it.

🧠 9️⃣ Interview-Level Answer

When asked:

“How do you decide Kafka partitions?”

Say:

Calculate peak messages/sec

Calculate message size

Check per-partition throughput

Check consumer processing capacity

Choose max of both

Add growth buffer

That’s a perfect answer.

🏁 Final Simple Formula
Partitions =
Max(
   Total MB/sec ÷ Per-partition MB/sec,
   Total msg/sec ÷ Consumer msg/sec capacity
)


If you want next level: