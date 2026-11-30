LayerTechnologyWhy

Hot counterRedis INCRAtomic, < 1ms, 1M ops/sec

Message queueKafkaDurable, partitioned, replayable

Batch writerKafka Consumer1000× write reduction

DedupRedis SETNX or Bloom filterPrevent duplicate likes


Persistent storeMongoDB shardedFlexible schema, horizontal scale

AnalyticsClickHouse / CassandraTime-series aggregation queries

Read cacheRedis + CDNAbsorbs 99% of read traffic




| Component  | Common Choice |
| ---------- | ------------- |
| Queue      | Apache Kafka  |
| Cache      | Redis         |
| Write DB   | MongoDB       |
| Feed Cache | Redis         |
| Analytics  | Kafka Streams |
| CDN        | Cloudflare    |
| Search     | Elasticsearch |



by combining:

CQRS
Kafka
batching
Redis counters
sharding
caching
async processing
eventual consistency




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
