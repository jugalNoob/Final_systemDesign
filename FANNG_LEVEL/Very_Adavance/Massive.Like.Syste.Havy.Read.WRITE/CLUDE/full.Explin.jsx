Step 1 — What happens when a user clicks "Like"
When a user taps Like, two things happen in parallel, immediately:
A) Redis INCR (synchronous, < 1ms)
INCR post:12345:likes   → returns new count instantly
This is what every user sees right away. Redis handles 100k+ increments per second with no problem. This is your "hot count."
B) Kafka event publish (async, fire-and-forget)
json{ "user_id": "u1", "post_id": "p12345", "action": "like", "ts": 1715678910 }
The API returns 200 OK instantly. The actual DB write happens later. This is the key trick — decoupling the write from the acknowledgment.

Step 2 — Preventing Duplicate Likes (Dedup)
Before publishing to Kafka, check Redis:
SETNX like:u1:p12345 1  EX 86400
If SETNX returns 0, the user already liked it — reject silently. If 1, proceed. This costs < 1ms and protects your DB from duplicate writes. For very large scale, use a Bloom Filter (probabilistic, uses 10× less memory, accepts rare false positives).

Step 3 — Kafka Partitioning
Kafka is the shock absorber between your API and your database. At 100k likes/sec, you cannot write each one individually to MongoDB — you'd destroy it.
Partition key = post_id. This guarantees all likes for the same post go to the same partition, so ordering is preserved and the consumer can batch them cleanly.


ValuePartitions32–128 (scale by throughput)Replication factor3 (no data loss)Retention7 days (replay on failure)

Step 4 — Batch Consumer (the most important optimization)
The Kafka Consumer reads events and batches them before writing to MongoDB:
js// Pseudo-code
buffer = {}
for event in kafka_batch:
    buffer[event.post_id] = buffer.get(event.post_id, 0) + 1

// One bulkWrite for 1000 events
db.post_likes.bulkWrite([
  { updateOne: { filter: {post_id: "p1"}, update: { $inc: { count: 412 } }, upsert: true }},
  { updateOne: { filter: {post_id: "p2"}, update: { $inc: { count: 588 } }, upsert: true }},
])
Flush trigger: every 500ms OR when buffer hits 1000 events — whichever comes first.
This turns 1,000,000 individual DB writes into ~2,000 bulk writes per second. A 500× reduction in write load.

Step 5 — MongoDB Schema & Sharding
Document schema:
js{
  _id: ObjectId(),
  post_id: "p12345",
  like_count: 4820341,
  updated_at: ISODate("2026-05-14T10:00:00Z"),
  created_at: ISODate("2024-03-01T...") // shard key field
}
Sharding Strategy — Time-Based vs Hash-Based
Time-Based (created_at)Hash-Based (post_id)Best forRange queries, analytics, archivalUniform write distributionHotspot riskYes — new posts all hit latest shardNoQuery efficiencyGreat for "likes in last 7 days"Must scatter-gatherRecommended?✅ Yes, with compound key✅ For write-heavy shards
Best practice: Use a compound shard key { created_at: 1, post_id: 1 }. Time gives you range query power; post_id prevents all new writes landing on one shard.

Step 6 — Who Gets to See the Like Count First? (Read Path)
This is a cache-aside with tiered fallback:
1. Check Redis → if hit, return in < 1ms   (hot posts, last 24h)
2. Check CDN edge cache → ~10ms             (geographically distributed users)
3. Query MongoDB → ~30ms                    (accurate, cold posts)
4. Write back to Redis with TTL             (warm the cache for next request)
For 100k users loading the same viral post simultaneously, the CDN or Redis absorbs 99%+ of traffic. MongoDB barely sees it.
CDN cache key: GET /post/12345/likes → cached for 30 seconds. After 30s, one backend request refreshes it for the next 30s for all users.

Step 7 — Eventual Consistency Window
StoreAccuracyLatencyRedis (INCR)±0–5 likes< 1msMongoDB (after batch flush)Exact~500ms delayCDN cache±30s stale10ms
This is acceptable. Instagram's like counts are eventually consistent. Users don't need millisecond-accurate like counts — they need fast page loads.

Complete Technology Summary