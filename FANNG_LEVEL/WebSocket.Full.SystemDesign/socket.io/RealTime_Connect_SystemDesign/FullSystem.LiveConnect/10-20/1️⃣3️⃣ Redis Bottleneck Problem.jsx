1️⃣3️⃣ Redis Bottleneck Problem
Problem

Millions of events/sec:

Redis CPU 100%
Solution
Redis Cluster
Shard-1
Shard-2
Shard-3

Partition users.

Example:

userId % shard