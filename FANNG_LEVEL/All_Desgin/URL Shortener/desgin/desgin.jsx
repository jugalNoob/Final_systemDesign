30. Complete Production Architecture
                USERS
                   ↓
             CDN / LB
                   ↓
           URL Redirect API
                   ↓
              REDIS CACHE
             ↓           ↓
       Cache Hit      Cache Miss
                          ↓
                     MongoDB
                          ↓
                    301 Redirect

WRITE FLOW
────────────

User
 ↓
URL Creation API
 ↓
Base62 Generator
 ↓
MongoDB Save
 ↓
Return Short URL

ANALYTICS FLOW
──────────────

Redirect Event
      ↓
    Kafka
      ↓
Analytics Workers
      ↓
Analytics Database
31. Important Scaling Concepts

You should deeply understand:

Base62 encoding
caching
sharding
replication
redirect optimization
rate limiting
analytics pipeline
Kafka async processing
32. Real Company Stack

Backend:

Node.js

Database:

MongoDB
PostgreSQL

Cache:

Redis

Queue:

Apache Kafka

Infra:

Docker
Kubernetes