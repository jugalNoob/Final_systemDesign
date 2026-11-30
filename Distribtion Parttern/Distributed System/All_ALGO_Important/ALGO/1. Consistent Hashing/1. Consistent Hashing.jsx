1. Consistent Hashing (Sharding Algorithm)
Why needed

When you have:

Redis cluster
MongoDB sharding
API load balancer

You need to distribute keys evenly across nodes.

Step-by-step
Take all servers (nodes)
Hash them on a ring (0 → 2³² space)
Hash the key (userId, email, etc.)
Move clockwise on ring
First server you hit = owner of that key
Example
Nodes: A, B, C on ring

Key: "user123"
hash(user123) → lands between B and C
→ assigned to C

Where used
Redis Cluster (sharding)
MongoDB shard key routing
Cassandra partitioning
CDN routing
In your project

👉 Kafka partition key = email/userId
👉 Redis cache key routing
👉 MongoDB shard selection