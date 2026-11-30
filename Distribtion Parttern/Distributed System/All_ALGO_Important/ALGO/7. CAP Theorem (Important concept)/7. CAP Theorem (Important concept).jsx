7. CAP Theorem (Important concept)

You cannot have all 3:

Consistency (C)
Availability (A)
Partition tolerance (P)
Step-by-step understanding

If network fails:

You must choose:
Stop responding (C)
Or return stale data (A)
Where used
MongoDB → CP/CA hybrid
Cassandra → AP
Kafka → AP with consistency options
In your project

👉 Redis cache = AP
👉 MongoDB = CP
👉 Kafka = AP system