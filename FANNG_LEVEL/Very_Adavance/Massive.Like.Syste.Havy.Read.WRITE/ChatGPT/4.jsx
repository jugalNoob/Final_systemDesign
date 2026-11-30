🧠 WHY NOT DIRECT DB WRITES?

Bad design:

User
 ↓
MongoDB updateOne()

At:

100K likes/sec

MongoDB becomes bottleneck.