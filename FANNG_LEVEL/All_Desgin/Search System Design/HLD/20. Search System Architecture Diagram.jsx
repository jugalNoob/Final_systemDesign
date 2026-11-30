20. Search System Architecture Diagram
                USER
                  ↓
           API GATEWAY
                  ↓
            LOAD BALANCER
                  ↓
          SEARCH SERVICE
                  ↓
        ┌─────────┴─────────┐
        ↓                   ↓
      REDIS            ELASTICSEARCH
   (cache hit)          (cache miss)
                             ↓
                      SEARCH SHARDS
                    ┌─────┬─────┬─────┐
                    ↓     ↓     ↓
                 shard1 shard2 shard3
                             ↓
                        MONGODB

WRITE FLOW
────────────

Product Service
      ↓
MongoDB Save
      ↓
Kafka Event
      ↓
Index Worker
      ↓
Elasticsearch Index