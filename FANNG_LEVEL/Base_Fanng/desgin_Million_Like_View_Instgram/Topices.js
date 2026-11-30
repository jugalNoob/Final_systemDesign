When you tap “Like” on Instagram, it feels instant.
But behind that tiny heart icon is a massive distributed system handling:

Millions of concurrent writes
Billions of daily like events
Multi-region traffic
Real-time UI updates
Strict consistency for user actions
A common question engineers ask is:

“Does Instagram directly update the database for every like?”

Short answer: No.

Long answer: It’s much more sophisticated than just Redis
 + Kafka + DB. Let’s break it down properly,
  step by step, like we would in a senior s
  ystem design discussion.





  🎯 Problem Definition
Design a Like system that:

Supports 100M+ daily active users
Handles 100K+ writes per second at peak
Prevents duplicate likes
Supports unlikes
Works across global regions
Maintains low latency (<100ms)
Survives failures
This is not just a counter problem. It’s a distributed systems problem.

🧠 Why Direct Database Writes Don’t Scale
If every like did this:

UPDATE posts SET like_count = like_count + 1 WHERE id = 123;
We’d run into:

Row locking contention
Hotspot issues
Disk I/O bottlenecks
Replication lag
Reduced throughput
At large scale, the database becomes the bottleneck.