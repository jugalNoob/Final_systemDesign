API Receives Like

🚀 REAL SOLUTION
Step 1 — API Receives Like
POST /like

Server validates:

auth
duplicate like
rate limit
Step 2 — Kafka Buffer

Instead of direct DB write:

Like event
   ↓
Kafka Topic

This is HUGE.

Kafka absorbs spikes.

WHY KAFKA?

Suppose:

Celebrity posts

Suddenly:

2M likes in 10 seconds

Without Kafka:

DB crashes

Kafka acts as:

Shock absorber
🧠 LIKE EVENT

Example event:

{
  "postId": "p1",
  "userId": "u55",
  "timestamp": 1711111
}
🚀 Step 3 — Kafka Partitions

Very important.

Partition 1
Partition 2
Partition 3

Allows:

Parallel processing
🧠 PARTITION KEY

Usually:

postId

Why?

Because all likes for same post go together.

Good for ordering/counting.

🚀 Step 4 — Like Consumers

Workers consume Kafka events.

Kafka
  ↓
Like Consumers

Workers update:

Redis counter
database
analytics
🚀 Step 5 — Redis Counter (MOST IMPORTANT)

Instagram-like systems do NOT read likes from DB every time.

Instead:

Redis stores live counters

Example:

post:p1:likes = 15000000

Redis handles massive read traffic.

WHY REDIS?

Because homepage reads are huge:

10M feed reads/sec

Redis is memory-based.

Very fast.

🚀 Step 6 — Batch Database Writes

MOST IMPORTANT optimization.

❌ Bad

Every like:

1 DB write

At:

100K/sec

DB dies.

✅ Good

Batch updates.

Example:

Collect 5000 likes
       ↓
Single bulk DB update

Huge optimization.

Batching Flow
Kafka Consumer
      ↓
Buffer in memory
      ↓
Every 1 sec
      ↓
bulkWrite()
Example MongoDB Bulk Write
await Post.bulkWrite([
  {
    updateOne: {
      filter: { _id: postId },
      update: {
        $inc: { likesCount: 5000 }
      }
    }
  }
]);

VERY important scaling technique.

🚀 Step 7 — MongoDB Sharding

Needed for huge scale.

WHY SHARDING?

One DB server cannot handle:

Billions of likes

Need multiple shards.

🧠 SHARDING OPTIONS
Option 1 — Key-Based Sharding

Example:

Shard by postId
postId % N

Good distribution.

Most common.

Option 2 — Time-Based Sharding

Example:

2026_JAN
2026_FEB

Useful for:

analytics
logs
time-series systems

BUT:

For likes systems:

Key-based better

because reads happen by:

postId
🚀 REAL SHARD FLOW
Post A → Shard 1
Post B → Shard 2
Post C → Shard 3

Now writes distributed.

🚀 HOT POST PROBLEM (VERY ADVANCED)

Huge issue.

Example:

Celebrity post gets 5M likes

All traffic hits:

ONE shard

called:

Hot Partition Problem
🚀 SOLUTION — COUNTER SHARDING

Instead of:

1 likes counter

Create:

likes_1
likes_2
likes_3
likes_4

Randomly distribute increments.

Later aggregate total.

Used in massive systems.

🚀 READ PATH (Fan-Out Side)

When users open feed:

GET /homepage

System does NOT query MongoDB heavily.

Instead:

Redis
 ↓
CDN
 ↓
Precomputed feed
🚀 Feed Read Flow
User
 ↓
CDN
 ↓
Load Balancer
 ↓
Feed API
 ↓
Redis
 ↓ miss
Read Replica
🚀 LIKE STATUS CHECK

Need:

Did THIS user like post?

Usually stored separately.

Example:

user_post_like

Could use:

Redis set
Cassandra
DynamoDB
MongoDB
🚀 Duplicate Like Prevention

Need unique constraint.

Example:

(userId, postId)

Prevents:

Double likes
🚀 Eventual Consistency

Very important.

Sometimes:

Like count updates after 1 second

Normal in distributed systems.

Because:

Kafka + batching + async workers
🚀 COMPLETE LIKE FLOW
User presses LIKE
        ↓
API Server
        ↓
Kafka Event
        ↓
Like Consumer
        ↓
Redis Counter Increment
        ↓
Batch DB Write
        ↓
MongoDB Shard
🚀 COMPLETE READ FLOW
User opens homepage
        ↓
CDN
        ↓
Feed API
        ↓
Redis Cache
        ↓
Read Replica