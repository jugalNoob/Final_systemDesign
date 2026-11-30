🧠 PART 2 — FAN-OUT ARCHITECTURE (READ SYSTEM)
Goal

Handle:

Millions of reads

Example:

homepage feeds
videos
reels
notifications
Example

Celebrity uploads:

1 write
   ↓
100M users watch

This becomes READ scaling problem.

🏗 Fan-Out Architecture
Users
   ↓
CDN
   ↓
Load Balancer
   ↓
API Servers
   ↓
L1 Cache
   ↓
Redis Cluster
   ↓
Read Replicas
   ↓
Primary DB
Step-by-Step
1️⃣ CDN (VERY IMPORTANT)

Most traffic never hits backend.

Static content served globally.

Examples:

images
videos
JS
CSS
Why CDN?

Without CDN:

100M users
   ↓
Origin server dies
2️⃣ Load Balancer

Distributes requests.

3️⃣ API Servers

Fetch feeds/data.

4️⃣ L1 Cache (Memory)

Fastest reads.

RAM cache

Per server cache.

5️⃣ Redis Cluster (L2)

Shared distributed cache.

Huge scaling layer.

Stores:

hot feeds
trending posts
sessions
6️⃣ Read Replicas

Separate read traffic from writes.

Reads → replicas
Writes → primary

Critical for scaling.

7️⃣ Primary DB

Only source of truth.

Avoid direct heavy reads.

🔥 Fan-Out Optimization Techniques


| Technique       | Why                    |
| --------------- | ---------------------- |
| CDN             | reduce backend traffic |
| Redis           | fast reads             |
| Read replicas   | DB scaling             |
| Feed precompute | faster homepage        |
| ETag            | reduce bandwidth       |
| Lazy loading    | fewer queries          |



🧠 Feed System (Most Important)
Fan-Out On Write

When post created:

Write post into followers feed

Fast reads.

Expensive writes.

Fan-Out On Read

Store once only:

Build feed dynamically

Cheap writes.

Heavy reads.

Real Companies Use Hybrid

| User Type    | Strategy         |
| ------------ | ---------------- |
| Normal users | Fan-Out On Write |
| Celebrities  | Fan-Out On Read  |



Because:

100M feed inserts = expensive
🧠 COMPLETE REAL COMPANY FLOW
Instagram Example
Upload Side (Fan-In)
Users upload reels/posts
         ↓
API Servers
         ↓
Kafka
         ↓
Workers
         ↓
Storage + DB
Feed Side (Fan-Out)
Followers open app
        ↓
CDN
        ↓
Redis
        ↓
Feed Service
        ↓
Read replicas
⚡ Biggest Difference