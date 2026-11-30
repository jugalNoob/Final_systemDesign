`Yes. In celebrity systems, the biggest
 scaling problem is often the read side.

Because:

1 celebrity post
        ↓
10M users open app
        ↓
10M feed reads

The system gets huge read traffic.`



Why Read Scaling Becomes Hard
Example

Celebrity uploads:

1 write

But followers generate:

Millions of reads

| Operation | Count          |
| --------- | -------------- |
| Write     | Small          |
| Read      | Extremely huge |


This is called:

Read-heavy architecture

Real Problems Caused by High Reads


1️⃣ Database Overload

Millions of users request:

SELECT * FROM feed

Database can crash.

2️⃣ Cache Pressure

Even Redis cache gets overloaded.

3️⃣ CDN Traffic Explosion

Image/video delivery becomes massive.

Platforms use CDNs heavily.

4️⃣ Network Bottlenecks

Huge outbound bandwidth needed.

Real Scaling Solutions
CDN

Store image near users.

User → Nearby CDN

instead of origin server.

Used by:

Cloudflare
Akamai Technologies
Cache Layer

Use:

Redis
Memcached

Popular posts cached in RAM.

Feed Precomputation

For smaller users:

Fan-Out On Write

Pre-build feeds.

Lazy Loading

Load posts gradually.

Load next 20 posts only

instead of entire feed.

Partitioning/Sharding

Split users across databases.

Shard 1 → users A-F
Shard 2 → users G-M
Async Queue Systems

Use:

Apache Kafka
RabbitMQ

to distribute work asynchronously.

Core Interview Insight

Celebrity systems are difficult because:

One write creates massive read amplification

This is the real Fan-Out scaling challenge.

Simple Formula
Followers ↑
   ↓
Reads ↑
   ↓
Scaling problem ↑

That is why feed systems are among the hardest backend architecture problems.