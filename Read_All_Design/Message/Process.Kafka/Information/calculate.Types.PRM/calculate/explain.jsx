Good — this is a core FAANG system design skill.
Most people use Kafka, but strong engineers know how to calculate partitions, brokers, consumers, throughput.

Let’s break it down in a clear + practical + interview-ready way.

🧠 🔥 STEP 1: Understand What You Need to Calculate

When designing Kafka, you estimate:

Throughput (messages/sec, MB/sec)
Partitions (parallelism)
Consumers (processing capacity)
Brokers (cluster size)
Storage (retention)
🚀 1. 📊 THROUGHPUT CALCULATION
🎯 Formula
Throughput = messages/sec × message size

📦 Example
Users = 1,000,000
Each sends = 2 events/sec
Message size = 1 KB

Total messages/sec = 1M × 2 = 2M msg/sec
Throughput = 2M × 1KB = 2 GB/sec

🧠 Interview Tip

Always say:

“First I calculate expected throughput”

⚙️ 2. 🔢 PARTITION CALCULATION (VERY IMPORTANT)
🎯 Formula
Partitions = Total Throughput / Throughput per partition

📦 Assumption (real-world)

1 partition ≈ 5–10 MB/sec

Example
Total throughput = 2 GB/sec = 2000 MB/sec
Each partition = 10 MB/sec

Partitions = 2000 / 10 = 200 partitions

🧠 Why partitions matter
parallel processing
consumer scaling
ordering guarantee
🧵 3. CONSUMER CALCULATION
🎯 Rule
1 partition = 1 consumer (max parallelism)

Example
Partitions = 200
Consumers = 200 (max)

⚠️ Important
Consumers > partitions → idle consumers ❌
Consumers < partitions → lag ❌

🏗️ 4. BROKER CALCULATION
🎯 Formula
Brokers = Partitions / partitions per broker

📦 Assumption
1 broker can handle ≈ 1000 partitions (safe)

Example
Partitions = 200
Replication factor = 3

Total replicas = 200 × 3 = 600

Brokers = 600 / 1000 ≈ 3 brokers ✔

🧠 Rule

Always use:

Minimum 3 brokers


(for fault tolerance)

🔁 5. REPLICATION FACTOR
🎯 Standard
Replication Factor = 3

Why?
1 node fails → still safe
2 nodes fail → still safe (depending ISR)

💾 6. STORAGE CALCULATION
🎯 Formula
Storage = throughput × retention time

Example
Throughput = 2 GB/sec
Retention = 24 hours

= 2 × 3600 × 24
= 172,800 GB ≈ 173 TB

With replication
Total storage = 173 TB × 3 = 519 TB

⚡ 7. REAL-TIME NOTIFICATION SYSTEM EXAMPLE (YOUR PROJECT)

Let’s apply to your system 👇

📦 Input
Users = 10M
Notifications/day = 2 per user
Message size = 0.5 KB

Step 1: Throughput
10M × 2 = 20M/day
≈ 231 msg/sec

Step 2: Partition
Assume 5 MB/sec per partition

Need only ~1–2 partitions
BUT for scaling → choose 10 partitions

Step 3: Consumers
10 partitions → 10 consumers

Step 4: Brokers
Replication factor = 3
Total replicas = 10 × 3 = 30

→ 3 brokers enough ✔

🧠 🔥 ADVANCED FORMULAS (FAANG LEVEL)
🔹 Partition by consumer capacity
Partitions = Total msg/sec / consumer processing rate


Example:

Consumer handles 100 msg/sec
Total = 2000 msg/sec

Partitions = 2000 / 100 = 20

🔹 Peak traffic planning

Always design for:

Peak = 3× average traffic

🔹 Latency constraint

If low latency needed:

More partitions → faster parallel processing

🚨 COMMON MISTAKES

❌ Too few partitions → bottleneck
❌ Too many partitions → overhead
❌ No replication → data loss
❌ No lag monitoring → system failure

🎯 INTERVIEW PERFECT ANSWER

If asked:

“How do you design Kafka capacity?”

Say:

I start by calculating throughput based on expected traffic and message size. Then I determine partitions based on throughput per partition and consumer processing capacity. Consumers are scaled based on partitions for parallelism. Brokers are calculated based on total partitions and replication factor, ensuring at least three brokers for fault tolerance. Finally, I estimate storage based on retention requirements.

🧠 FINAL MENTAL MODEL
Traffic → Throughput → Partitions → Consumers → Brokers → Storage

🚀 If you want next level

I can:

💥 1. Build a Kafka calculator tool (like real companies use)
🧠 2. Give FAANG-level system design questions on this
🚨 3. Simulate scaling failure (wrong partition → lag)
🧱 4. Apply this to your notification system in real numbers