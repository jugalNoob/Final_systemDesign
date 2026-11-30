| Concept                   | Main question                           |
| ------------------------- | --------------------------------------- |
| **Latency**               | How fast is one request?                |
| **Throughput**            | How much work can we handle?            |
| **Bandwidth**             | How much data can the network transfer? |
| **ETag**                  | Can we avoid sending unchanged data?    |
| **Idempotency**           | How do we prevent duplicate operations? |
| **Message Queue**         | How do we process work asynchronously?  |
| **Polling/SSE/WebSocket** | How do we send real-time updates?       |
| **P2P**                   | How can devices communicate directly?   |
| **Streams**               | How do we process data continuously?    |


One thing I would add

Your list is a good foundation, but it's not yet the complete basic System Design foundation.

After these, I would learn:

                 SYSTEM DESIGN
                       │
        ┌──────────────┼──────────────┐
        ↓              ↓              ↓
   Fundamentals     Components      Scaling
        │              │              │
   Latency          Load Balancer   Horizontal
   Throughput       Cache           Scaling
   Bandwidth        Database        Vertical
   Availability     Queue           Scaling
   Reliability      API Gateway     Sharding
        │              │              │
        ↓              ↓              ↓
     Caching       Redis/Kafka    Replication
     CAP           PostgreSQL     Partitioning
     Consistency   MongoDB       CDN

Then move toward:

API Design
   ↓
Caching
   ↓
Database Design
   ↓
Load Balancing
   ↓
Message Queues
   ↓
Replication
   ↓
Sharding
   ↓
Distributed Systems
   ↓
CAP Theorem
   ↓
Consistency
   ↓
High-Level Design

Your current folder structure is actually a good personal System Design notebook. I'd keep it and gradually add Caching, LoadBalancer, Database, CAP, Replication, Sharding, and Consistency next.