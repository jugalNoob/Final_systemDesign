2️⃣2️⃣ REAL SYSTEM FLOW
User
 |
 v

Load Balancer
 |
 v

WebSocket Server
 |
 v

HashMap(userId->socket)
 |
 v

Redis Pub/Sub
 |
 v

Kafka Queue
 |
 v

Consumers
 |
 v

MongoDB (B+ Tree Index)
 |
 v

Redis LRU Cache
2️⃣3️⃣ Golden Rule

Realtime systems survive using:

Queues
Caching
Partitioning
Hashing
Async Processing
Efficient Lookup

NOT by brute force CPU.