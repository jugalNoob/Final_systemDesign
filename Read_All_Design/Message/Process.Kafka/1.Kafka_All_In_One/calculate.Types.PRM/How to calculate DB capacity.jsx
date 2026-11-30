Good 🔥 this is real system design thinking.

You want:

How to calculate Database capacity?

Let’s break it into simple practical steps.

🧠 1️⃣ What “DB Capacity” Means

Database capacity =

How much load your database can handle in terms of:

Reads per second (RPS)

Writes per second (WPS)

Storage size

Connections

Query complexity

🧮 2️⃣ Basic Capacity Formula
A. Throughput Capacity
DB RPS = Concurrent Connections / Avg Query Time


Example:

If:

DB handles 200 concurrent queries

Average query time = 20ms (0.02 sec)

Then:

200 / 0.02 = 10,000 queries per second


👉 That’s theoretical max.

🧮 3️⃣ Another Practical Formula (Very Important)
Concurrency = RPS × Query Time


If your app sends:

1,500 requests per second
Each DB query takes 10ms (0.01 sec)


Then:

1500 × 0.01 = 15 concurrent DB operations


That’s very low → DB is safe.

📦 4️⃣ Storage Capacity Calculation

Formula:

Total Storage = Avg Document Size × Number of Documents


Example:

If:

1 document = 2 KB

5 million documents

Then:

2 KB × 5,000,000
= 10,000,000 KB
= ~10 GB


Now add:

Index size (30–50% extra)

Growth per year

⚙ 5️⃣ What Actually Limits DB Capacity

Main bottlenecks:

1️⃣ CPU

Complex queries
Aggregation
Sorting without index

2️⃣ RAM

Index should fit in RAM

If index > RAM → performance drops

3️⃣ Disk IOPS

Write-heavy systems
Logging
Replication

🔥 6️⃣ MongoDB Capacity Example (Since You Use Mongo)

For MongoDB:

Capacity depends on:

Working set size

Index fit in memory

WiredTiger cache (50% RAM default)

If:

8GB RAM server
→ Mongo gets ~4GB cache

If your indexes fit in 4GB → fast
If not → disk reads → slow

🧠 7️⃣ Real Production Way To Measure

You don’t guess.

You:

1️⃣ Run load test
2️⃣ Increase traffic gradually
3️⃣ Monitor:

CPU %

IOPS

Query latency

Connection usage

Lock percentage

When:

CPU > 80%

Latency spikes

Queue builds

👉 That is your capacity limit.

🧮 8️⃣ Quick Estimation Method

If average query time = 5ms

1 second / 0.005 = 200 queries per connection per second


If DB allows 100 connections:

200 × 100 = 20,000 QPS theoretical


Real-world safe limit:

👉 40–60% of that

= 8k–12k QPS

🚀 9️⃣ For Your Case (From Previous Message)

You said:

100,000 per minute
= 1,667 RPS

If each request hits DB once
Query time = 10ms

1667 × 0.01 = 16 concurrent queries


That is very small.

Your DB is not stressed.

Unless:

You run heavy aggregations

No indexes

Large document scans

🎯 10️⃣ Advanced Capacity Planning (Interview Level)

You must consider:

Read/Write ratio
Replication
Sharding
Failover
Peak traffic (2x normal)

Example:

Normal: 1k RPS
Peak: 3k RPS

Always design for peak.

🏁 Final Simple Formula Summary
Throughput
Max QPS ≈ Connections / Avg Query Time

Concurrency
Concurrency = RPS × Query Time

Storage
Storage = DocSize × Count + IndexSize


If you want next level: