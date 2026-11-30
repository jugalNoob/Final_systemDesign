use all tech

08:58
Claude responded: Here's the full ASCII + visual design of the complete Instagram Like System using every technology layer: Here's what each ASCII block is showing you and why i…
Here's the full ASCII + visual design of the complete Instagram Like System using every technology layer:



Here's what each ASCII block is showing you and why it matters:

Layer 1–2 (Client → Gateway): Every request hits the load balancer first. Rate limiting (100 likes/min per user) stops abuse before it reaches your services. This alone blocks 90% of bot traffic.

Layer 3 (Like Service): The core logic does 3 things in order — dedup check → counter increment → async event publish. The user only waits for steps 1 and 2. Kafka publish is fire-and-forget, so your API responds in under 5ms regardless of DB load.

Layer 4 (Redis): Two separate Redis use cases. Hot counters use INCR which is atomic — no race conditions even with 100k concurrent likes on one post. Dedup uses SETNX ("set if not exists") which returns 0 if already liked, blocking the second write before it ever reaches Kafka.

Layer 5 (Kafka): Partitioning by post_id is the key design decision. It guarantees all likes for one post land in one partition, so the consumer can aggregate them cleanly without cross-shard merges. 64 partitions = 64 parallel consumer threads.

Layer 6 (Batch Consumer): This is where 1 million writes becomes 2,000 writes. The consumer holds events in memory, groups by post_id, then does a single MongoDB bulkWrite. If the consumer crashes, Kafka's offset means it replays from exactly where it left off — zero data loss.

Layer 7 (Databases): MongoDB uses a compound shard key {created_at, post_id} — time gives you range queries and archival, post_id prevents hotspots. ClickHouse handles the "trending posts" query that would kill MongoDB. Cassandra answers "did user X like post Y?" in O(1).

Layer 8 (Read path): 80% of reads never hit your backend at all — CDN serves them. Of the 20% that miss CDN, 90% hit Redis. MongoDB only sees truly cold traffic.




LAYER 1 — CLIENT (100K+ concurrent users)
  [iOS App]   [Android App]   [Web Browser]   [3rd party API]
      |              |               |                |
      +——————————————+———————————————+————————————————+
                                |
                    POST /like  {user_id, post_id}
                    DELETE /unlike
                    GET /likes?post_id=X




                    LAYER 2 — API GATEWAY + LOAD BALANCER
  ┌──────────────────────────────────────────────────────────┐
  │  NGINX / AWS ALB / Cloudflare                            │
  │                                                          │
  │  ① Rate limit: 100 likes/min per user (token bucket)    │
  │  ② Auth:  JWT / OAuth2 token validation                  │
  │  ③ Route: /like  ──────▶  Like Service cluster          │
  │  ④ TLS termination + DDoS protection                     │
  └──────────────────────────────────────────────────────────┘
                              │
               ┌──────────────┼──────────────┐
               ▼              ▼              ▼
         [Like Svc 1]   [Like Svc 2]   [Like Svc N]    (stateless)




         LAYER 3 — LIKE SERVICE (stateless microservice)
  ┌─────────────────────────────────────────────────────────────────┐
  │  Like Service  (Go / Java / Node — horizontally scalable)       │
  │                                                                 │
  │  on POST /like:                                                 │
  │    1. Check dedup ──────────────────────────▶ Redis SETNX       │
  │       if already liked → return 409 Conflict                    │
  │                                                                 │
  │    2. Increment hot counter ────────────────▶ Redis INCR        │
  │       INCR post:{post_id}:likes   → < 1ms                       │
  │                                                                 │
  │    3. Publish event ───────────────────────▶ Kafka              │
  │       topic: like-events                                        │
  │       key:   post_id  (for partition routing)                   │
  │       value: {user_id, post_id, ts, action:"like"}              │
  │                                                                 │
  │    4. Return 200 OK immediately  ← user sees result at step 2   │
  └─────────────────────────────────────────────────────────────────┘


  LAYER 4 — REDIS (hot counter + dedup)
  ┌──────────────────────────────────┐  ┌──────────────────────────────────┐
  │  REDIS — Hot Like Counters       │  │  REDIS — Dedup Store             │
  │  (Redis Cluster, 6 shards)       │  │  (Bloom Filter or SETNX)         │
  │                                  │  │                                  │
  │  post:1001:likes  → 4,820,341   │  │  like:u99:p1001  → 1  TTL:24h   │
  │  post:1002:likes  → 128,004     │  │  like:u44:p1002  → 1  TTL:24h   │
  │  post:1003:likes  → 9,302       │  │  like:u77:p1003  → 1  TTL:24h   │
  │                                  │  │                                  │
  │  INCR  → atomic, < 1ms          │  │  SETNX = "SET if Not eXists"     │
  │  1,000,000 ops/sec per shard     │  │  returns 0 if key exists → dup   │
  │                                  │  │  Bloom filter: 10× less memory   │
  │  TTL: 48h  (evict cold posts)    │  │  ~0.1% false positive rate       │
  └──────────────────────────────────┘  └──────────────────────────────────┘




  LAYER 5 — KAFKA (message queue + partitioning)
  Topic: like-events   Partitions: 64   Replication: 3   Retention: 7 days

  Producer (Like Service)
        │
        │  key = post_id  →  hash(post_id) % 64  →  partition number
        │
        ▼
  ┌──────────┬──────────┬──────────┬──────────┬──────────┬──────────┐
  │  Part 0  │  Part 1  │  Part 2  │  Part 3  │  ...     │  Part 63 │
  │ post1001 │ post1044 │ post1022 │ post1099 │          │ post1087 │
  │ post1078 │ post1011 │ post1055 │ post1066 │          │ post1033 │
  │  offset  │  offset  │  offset  │  offset  │          │  offset  │
  │ 0,1,2... │ 0,1,2... │ 0,1,2... │ 0,1,2... │          │ 0,1,2... │
  └──────────┴──────────┴──────────┴──────────┴──────────┴──────────┘
        │          │          │          │                      │
        └──────────┴──────────┴──────────┴──────────────────────┘
                                   │
                         Consumer Group: batch-writer
                         (one consumer per partition)






                         LAYER 6 — BATCH CONSUMER (write amplification reduction)
  ┌──────────────────────────────────────────────────────────────────────┐
  │  Kafka Batch Consumer  (Kafka Streams / Flink / custom consumer)     │
  │                                                                      │
  │  Flush trigger:  every 500ms  OR  when buffer hits 1000 events       │
  │                                                                      │
  │  Step 1 — Consume batch from Kafka:                                  │
  │    {u1,p1001,like} {u2,p1001,like} {u3,p1002,like} × 1000 events    │
  │                                                                      │
  │  Step 2 — Aggregate in memory:                                       │
  │    buffer = { "p1001": +847, "p1002": +153 }                         │
  │                                                                      │
  │  Step 3 — One bulkWrite to MongoDB:                                  │
  │    db.post_likes.bulkWrite([                                         │
  │      {updateOne:{filter:{post_id:"p1001"},                           │
  │                  update:{$inc:{like_count:847}}, upsert:true}},      │
  │      {updateOne:{filter:{post_id:"p1002"},                           │
  │                  update:{$inc:{like_count:153}}, upsert:true}}       │
  │    ])                                                                │
  │                                                                      │
  │  Result: 1,000,000 events/sec  →  ~2,000 DB writes/sec  (500× less) │
  │                                                                      │
  │  Step 4 — Sync Redis ← MongoDB every 60s (reconcile drift)          │
  └──────────────────────────────────────────────────────────────────────┘
                    │                              │
                    ▼                              ▼
             [MongoDB Sharded]            [ClickHouse / Cassandra]
LAYER 7 — DATABASES (persistent store + analytics)
  ┌────────────────────────────────────────────────────





  LAYER 7 — DATABASES (persistent store + analytics)
  ┌─────────────────────────────────────────────────────────────────────┐
  │  MongoDB Sharded Cluster  (primary store)                           │
  │                                                                     │
  │  Collection: post_likes                                             │
  │  {                                                                  │
  │    _id:        ObjectId("..."),                                     │
  │    post_id:    "p1001",                                             │
  │    like_count: 4820341,                                             │
  │    created_at: ISODate("2024-03-01"),   ← SHARD KEY (time-based)  │
  │    updated_at: ISODate("2026-05-14")                                │
  │  }                                                                  │
  │                                                                     │
  │  Shard key: { created_at: 1, post_id: 1 }  (compound)              │
  │                                                                     │
  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
  │  │  Shard 0    │  │  Shard 1    │  │  Shard 2    │  │ Shard N  │  │
  │  │ 2020–2022   │  │ 2023–2024   │  │ 2025–2026   │  │ future   │  │
  │  │ (cold/arch) │  │ (warm)      │  │ (hot/new)   │  │          │  │
  │  │ replica×3   │  │ replica×3   │  │ replica×3   │  │ replica3 │  │
  │  └─────────────┘  └─────────────┘  └─────────────┘  └──────────┘  │
  │                                                                     │
  │  Index:  { post_id: 1 }   { created_at: -1 }                       │
  └─────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────┐  ┌────────────────────────────────┐
  │  ClickHouse  (analytics)       │  │  Cassandra  (user-like history) │
  │                                │  │                                 │
  │  SELECT post_id,               │  │  TABLE user_liked_posts         │
  │    sum(like_count) as total    │  │  PRIMARY KEY (user_id, post_id) │
  │  FROM like_events              │  │  WITH CLUSTERING ORDER BY       │
  │  WHERE ts > now() - INTERVAL  │  │    (liked_at DESC)              │
  │    1 HOUR                      │  │                                 │
  │  GROUP BY post_id              │  │  Query: "did user X like post Y?"│
  │  ORDER BY total DESC           │  │  READ: O(1)  WRITE: O(1)       │
  │  LIMIT 100                     │  │  Scales to billions of rows     │
  │  → trending posts in real-time │  └────────────────────────────────┘
  └────────────────────────────────┘




  LAYER 8 — READ PATH (who sees likes first)
  GET /post/{id}/likes
        │
        ▼
  ┌─────────────────────────────────────────────────────────────────┐
  │  Cache-aside  read  strategy                                    │
  │                                                                 │
  │  1. CDN Edge (Cloudflare / Fastly)        latency: ~5ms        │
  │     cache-control: max-age=30             hit rate: ~80%       │
  │     Key: /like/p1001   TTL: 30 seconds                         │
  │     → 100K users → 1 backend request every 30s                 │
  │                │                                               │
  │                │ MISS                                          │
  │                ▼                                               │
  │  2. Redis (hot counter)                   latency: < 1ms       │
  │     GET post:p1001:likes  → "4820341"     hit rate: ~18%       │
  │     Set TTL 48h on access                                       │
  │                │                                               │
  │                │ MISS (cold/old post)                          │
  │                ▼                                               │
  │  3. MongoDB (sharded read)                latency: ~30ms        │
  │     db.post_likes.findOne({post_id:"p1001"})                   │
  │     Routes to correct shard via mongos router                   │
  │     Write-back: SETEX post:p1001:likes 172800 {count}          │
  └─────────────────────────────────────────────────────────────────┘



  COMPLETE DATA FLOW SUMMARY
  USER TAPS ♥                                         TIME
  ───────────────────────────────────────────────────────────
  Like Service receives POST /like                     0ms
    │
    ├──▶ Redis SETNX (dedup check)                  ~0.5ms
    │      ↳ if 0 → already liked, reject
    │
    ├──▶ Redis INCR post:{id}:likes                 ~0.8ms
    │      ↳ user sees updated count instantly
    │
    └──▶ Kafka publish (async, non-blocking)          ~2ms
           ↳ API returns 200 OK ◀── user is done

  BACKGROUND (user never waits for this):
    Kafka Consumer batches events                   500ms
    bulkWrite to MongoDB shards                    ~530ms
    ClickHouse receives event for analytics        ~600ms
    Cassandra logs user-post pair                  ~600ms
    CDN cache invalidated / updated               ~660ms
    Redis sync reconciliation                       60s

  ───────────────────────────────────────────────────────────
  ───────────────────────────────────────────────────────────
  CONSISTENCY:  Redis = ±0-5 likes  │  Mongo = exact (±500ms)
  THROUGHPUT:   100,000 likes/sec   │  DB writes = ~200/sec
  LATENCY p99:  < 5ms write         │  < 10ms read (CDN hit)


  Redis INCR
Redis SETNX
Bloom Filter
Kafka Topics
Partitioning
Consumer Group
MongoDB Shards
Time-based sharding
ClickHouse
Cassandra
CDN Edge Cache
Batch Writer
Load Balancer
Rate Limiter

