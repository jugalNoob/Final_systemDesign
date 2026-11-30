                                      INTERNET USERS
                                              │
                           ┌──────────────────┴──────────────────┐
                           │                                     │
                           ▼                                     ▼
                 ┌─────────────────┐                   ┌─────────────────┐
                 │      CDN        │                   │  Mobile Clients │
                 │ Cloudflare/Edge │                   │   Web / App     │
                 └────────┬────────┘                   └────────┬────────┘
                          │                                     │
                          └──────────────────┬──────────────────┘
                                             ▼
                           ┌────────────────────────────────────┐
                           │         LOAD BALANCER              │
                           │        NGINX / AWS ALB             │
                           └────────────────┬───────────────────┘
                                            │
               ┌────────────────────────────┼────────────────────────────┐
               ▼                            ▼                            ▼
      ┌────────────────┐         ┌────────────────┐         ┌────────────────┐
      │ Node API #1    │         │ Node API #2    │         │ Node API #N    │
      │ Cluster Worker │         │ Cluster Worker │         │ Cluster Worker │
      └────────┬───────┘         └────────┬───────┘         └────────┬───────┘
               │                           │                           │
               └───────────────┬───────────┴───────────────┬──────────┘
                               │                           │
         ┌─────────────────────┘                           └─────────────────────┐
         ▼                                                                           ▼

╔════════════════════════════════ WRITE SIDE (CQRS COMMAND SIDE) ═══════════════════════════════╗

      ┌──────────────────────────────────────────────────────────────────────────────┐
      │                        COMMAND ROUTES                                       │
      │ POST /like                                                                  │
      │ POST /comment                                                               │
      │ POST /upload                                                                │
      │ POST /follow                                                                │
      └──────────────────────────────┬──────────────────────────────────────────────┘
                                     │
                                     ▼
                    ┌────────────────────────────────┐
                    │     REDIS DEDUP SYSTEM         │
                    │ SETNX userId:postId            │
                    │ Prevent duplicate likes        │
                    └────────────────┬───────────────┘
                                     │
                                     ▼
                    ┌────────────────────────────────┐
                    │        KAFKA CLUSTER           │
                    │  post-events / like-events     │
                    │  partition by postId           │
                    └────────────────┬───────────────┘
                                     │
          ┌──────────────────────────┼──────────────────────────┐
          ▼                          ▼                          ▼
 ┌────────────────┐        ┌────────────────┐        ┌────────────────┐
 │ Like Consumer  │        │ Feed Consumer  │        │ Analytics Cons │
 │ Kafka Worker   │        │ Kafka Worker   │        │ Kafka Worker   │
 └───────┬────────┘        └───────┬────────┘        └───────┬────────┘
         │                         │                         │
         ▼                         ▼                         ▼

 ┌────────────────┐      ┌──────────────────┐     ┌────────────────────┐
 │ Redis Counter  │      │ Feed Generator   │     │ ClickHouse/Cassandra│
 │ INCR likes     │      │ Fan-out Service  │     │ Analytics Storage   │
 └───────┬────────┘      └────────┬─────────┘     └────────────────────┘
         │                        │
         ▼                        ▼

 ┌──────────────────────────────────────────────────────────────────────┐
 │                      BATCH WRITER SERVICE                           │
 │ Collect 1000/5000 likes                                             │
 │ bulkWrite() every second                                             │
 └─────────────────────────────┬────────────────────────────────────────┘
                               │
                               ▼

                 ┌────────────────────────────────────┐
                 │      MONGODB SHARDED CLUSTER       │
                 │                                    │
                 │  Shard 1 → postId range/hash       │
                 │  Shard 2 → postId range/hash       │
                 │  Shard 3 → postId range/hash       │
                 │                                    │
                 │ Primary + Replica Set              │
                 └────────────────────────────────────┘


╔════════════════════════════════ READ SIDE (CQRS QUERY SIDE) ═══════════════════════════════════╗

      ┌──────────────────────────────────────────────────────────────────────────────┐
      │                         QUERY ROUTES                                        │
      │ GET /homepage                                                               │
      │ GET /feed                                                                   │
      │ GET /reels                                                                  │
      │ GET /profile                                                                │
      └──────────────────────────────┬──────────────────────────────────────────────┘
                                     │
                                     ▼
                    ┌────────────────────────────────┐
                    │         L1 MEMORY CACHE        │
                    │      In-process Node cache     │
                    └────────────────┬───────────────┘
                                     │ MISS
                                     ▼
                    ┌────────────────────────────────┐
                    │         REDIS CLUSTER          │
                    │      Feed Cache / Counters     │
                    │      99% read absorption       │
                    └────────────────┬───────────────┘
                                     │ MISS
                                     ▼
                    ┌────────────────────────────────┐
                    │       READ REPLICAS            │
                    │     Mongo Secondary Nodes      │
                    └────────────────┬───────────────┘
                                     │
                                     ▼
                    ┌────────────────────────────────┐
                    │      RESPONSE TO USERS         │
                    │     Feed + Like Counts         │
                    └────────────────────────────────┘



╔════════════════════════════════ HOT POST COUNTER SHARDING ═════════════════════════════════════╗

                    Celebrity Post → 50M Likes

                    Instead of ONE counter:

                           likesCount = 50M

                    Use distributed counters:

                         likes_1 = 12M
                         likes_2 = 11M
                         likes_3 = 14M
                         likes_4 = 13M

                    Aggregate total later.



╔════════════════════════════════ EVENTUAL CONSISTENCY FLOW ═════════════════════════════════════╗

           User LIKE
               │
               ▼
        Redis updated instantly
               │
               ▼
        Kafka async propagation
               │
               ▼
        Batch DB update later

        Result:
        Super fast system
        with slight delay allowed



╔════════════════════════════════ COMPLETE SCALING STRATEGY ═════════════════════════════════════╗

   Problem                              Solution

   Massive reads               →        CDN + Redis
   Massive writes              →        Kafka
   DB overload                 →        Batch writing
   Hot celebrity posts         →        Counter sharding
   Duplicate likes             →        Redis SETNX
   Feed generation             →        Fan-out workers
   Horizontal DB scaling       →        MongoDB sharding
   Heavy analytics             →        ClickHouse/Cassandra
   Slow processing             →        Async consumers
   Read/write separation       →        CQRS
   Feed speed                  →        Redis cache
   Event spikes                →        Kafka buffering



╔════════════════════════════════ FINAL INTERNET-SCALE IDEA ═════════════════════════════════════╗

                    NOT ONE BIG SERVER

                                 BUT

      MANY SPECIALIZED DISTRIBUTED SYSTEMS WORKING TOGETHER

            Cache + Queue + Sharding + CQRS + Async Workers