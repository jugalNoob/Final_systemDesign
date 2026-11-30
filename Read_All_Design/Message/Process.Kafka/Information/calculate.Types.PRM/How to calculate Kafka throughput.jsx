Perfect 🔥 now you’re thinking like real distributed systems engineer.

✅ What Is Kafka Throughput?

Kafka throughput =

How many messages per second Kafka can produce + store + deliver to consumers.

Usually measured in:

Messages per second

MB per second

🧮 1️⃣ Basic Throughput Formula
Producer Throughput
Throughput = Message Size × Messages per Second


Example:

If:

5,000 messages/sec

Each message = 2 KB

5000 × 2KB = 10,000 KB/sec
= ~10 MB/sec


That is producer throughput.

🧠 2️⃣ Broker Throughput Formula

For Kafka broker:

Broker Throughput ≈ Disk Write Speed × Replication Efficiency


Because Kafka is disk-based.

If disk can write:

200 MB/sec

Replication factor = 3

Then effective throughput ≈

200 / 3 ≈ 66 MB/sec


Why divide?

Because message is written to:

Leader

2 Followers

📦 3️⃣ Partition Impact

More partitions = more parallelism.

If:

1 partition → 1 thread
10 partitions → 10 parallel writes

Throughput increases with partitions.

That’s why in production we use:

12 partitions

24 partitions

48 partitions

🧵 4️⃣ Consumer Throughput

Consumer throughput depends on:

Number of partitions
Number of consumers in group
Processing time per message


Formula:

Max parallel consumers = number of partitions


If:

Topic = 6 partitions
Consumer group = 6 consumers

→ Full parallel consumption

If 3 consumers → 3 partitions active

🔥 5️⃣ Real Example Calculation

You want:

100,000 messages per minute

Convert to per second:

100,000 / 60 = 1666 messages/sec


If message size = 1 KB:

1666 × 1 KB = ~1.6 MB/sec


This is very small load for Kafka.

Even one broker can handle this easily.

🏗 6️⃣ Real Production Throughput Numbers

On decent hardware:

Single broker can handle 50–200 MB/sec

Millions of messages per second possible

Depends on disk (SSD vs HDD)

Example production distro:

Apache Kafka

Designed for:

High sequential disk writes

Horizontal scaling

Partition-based parallelism

⚡ 7️⃣ Quick Throughput Estimation Formula
Total Throughput = Partitions × Per-Partition Throughput


If:

1 partition handles 10 MB/sec
10 partitions → 100 MB/sec

🧠 8️⃣ What Limits Kafka Throughput?

Main bottlenecks:

1️⃣ Disk I/O
2️⃣ Network bandwidth
3️⃣ Replication factor
4️⃣ Message size
5️⃣ Acknowledgment settings (acks=all slower)
6️⃣ Compression type

🎯 9️⃣ Interview Level Answer

To calculate Kafka throughput:

Step 1:
Calculate messages/sec

Step 2:
Multiply by message size

Step 3:
Divide by replication factor

Step 4:
Ensure disk write speed supports it

Step 5:
Add partitions for parallelism

🏁 Final Simple Formula
Throughput (MB/sec) = 
Messages/sec × Avg Message Size / Replication Factor
