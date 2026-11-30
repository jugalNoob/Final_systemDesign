🧠 4️⃣ Key Topics in Availability (INTERVIEW IMPORTANT)
🔥 1. Redundancy

👉 Duplicate everything

Multiple servers
Multiple databases

If one fails → others work

🔥 2. Failover

👉 Switch to backup system automatically

Primary DB fails → Secondary DB starts

🔥 3. Replication

👉 Copy data to multiple machines

Used in databases and Kafka

🔥 4. Load Balancing

👉 Distribute traffic so no single server fails

User → LB → Server 1 / 2 / 3

🔥 5. Health Checks

👉 System checks if service is alive

If not → remove it from traffic

🔥 6. Auto Recovery

👉 System restarts failed services automatically

🔥 7. Multi-region Deployment

👉 System runs in multiple locations

If one region fails → another takes over

Used by:

Netflix
🔥 8. Circuit Breaker

👉 Stop calling failing service

Prevents full system crash

🔥 9. Graceful Degradation

👉 System still works with limited features

Example:

Video low quality instead of full stop
🧠 5️⃣ Availability Problems (IMPORTANT)
❌ Server crash

System goes down

❌ Database failure

Data not accessible

❌ Network failure

Services cannot talk

❌ Dependency failure

One service breaks whole system

🎯 6️⃣ Simple Interview Answer

“Availability means how long a system stays up and running without failure. High availability is achieved using redundancy, replication, load balancing, failover systems, and health checks to ensure the system continues working even if some components fail.”

🚀 7️⃣ Your Connection (IMPORTANT)

You already know:

Kafka replication → availability
Circuit breaker → availability
Retry + fallback → availability

💥 That means:
👉 You are already designing high availability systems
systems

🧠 FINAL MEMORY RULE

👉 “Availability = System should NOT go down”