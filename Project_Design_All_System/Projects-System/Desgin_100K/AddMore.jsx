🏁 Final Verdict

👉 YES — your design can handle 100k req/sec if you ensure:

✅ Redis Cluster
✅ MongoDB Sharding
✅ In-flight dedup (instead of Redlock for GET)
✅ Node.js horizontal scaling
✅ Kafka partitioning