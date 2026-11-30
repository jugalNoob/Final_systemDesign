| Goal                | Meaning                     | Focus                      | Main Patterns Used                                                     | Example in System                               | Kafka / Cache Role                                       | Interview Keywords                                  |
| ------------------- | --------------------------- | -------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------- |
| **Availability**    | System is always UP         | Uptime                     | Load Balancer, Failover, Replication, Health Check, Circuit Breaker    | Server never goes down even if one fails        | Kafka consumers continue if broker fails                 | “99.99% uptime”, “failover”, “redundancy”           |
| **Reliability**     | System gives correct result | Data correctness           | Idempotency, Retry, DLQ, Transactions, Consistency, Backoff            | Payment/order always correct even after failure | Kafka ensures no message loss + DLQ stores failed events | “exactly-once”, “data integrity”, “consistency”     |
| **Scalability**     | System handles more load    | Performance under traffic  | Horizontal scaling, Sharding, Caching, Microservices, Async processing | Millions of users using Instagram at same time  | Kafka handles high throughput + Redis reduces DB load    | “load handling”, “horizontal scaling”, “throughput” |
| **Performance**     | System responds fast        | Speed                      | Cache, CDN, Indexing, Connection pooling                               | Fast feed loading in Instagram                  | Redis cache reduces DB calls                             | “low latency”, “fast response”                      |
| **Fault Tolerance** | System survives failure     | Recovery                   | Replication, Backup, Failover, Circuit Breaker                         | DB server crashes but system still works        | Kafka replication (ISR) prevents data loss               | “resilience”, “failure recovery”                    |
| **Consistency**     | Same data everywhere        | Data accuracy across nodes | Strong/Eventual consistency, Replication control                       | User balance same in all DB copies              | Kafka ordering + DB replication strategy                 | “CAP theorem”, “data sync”                          |



Feature,Concept,The Hook,Engineering Strategy,Component Example
Scalability,BIG System,How do we handle 10× or 100× traffic?,Horizontal Scaling: Partitioning data (sharding) and stateless services.,Microservices & Redis Cache
Availability,UP System,How do we ensure 99.99% uptime during a crash?,Redundancy: Eliminating Single Points of Failure (SPOF) and automated failover.,Load Balancer & Circuit Breakers
Reliability,CORRECT System,How do we guarantee the data is accurate and not lost?,"Fault Tolerance: Idempotency, retries, and write-ahead logging.",Kafka & PostgreSQL Replication



🧠 FAANG SYSTEM THINKING (IMPORTANT 🔥)
🎯 Real system is NOT one goal

👉 It is always:

Availability + Reliability + Scalability + Performance

🏗️ Combined System Flow (Interview Gold)
Client Request
   ↓
Load Balancer → (Availability)
   ↓
Microservices → (Scalability)
   ↓
Cache Layer → (Performance + Availability)
   ↓
Kafka → (Scalability + Reliability)
   ↓
Database → (Reliability + Consistency)
   ↓
Circuit Breaker + Retry → (Failure Handling)

🧠 ONE-LINE FAANG ANSWER

👉 If interviewer asks:

“How do real systems work?”

Say:

“Real-world systems are designed by combining scalability, availability, and reliability together using patterns like load balancing, caching, replication, Kafka-based async processing, and failure-handling mechanisms like retries and circuit breakers.”

🚀 MEMORY TRICK (SUPER SIMPLE)

| Concept      | Shortcut          |
| ------------ | ----------------- |
| Availability | Always ON         |
| Reliability  | Always CORRECT    |
| Scalability  | Handle MORE USERS |




🧠 3️⃣ Real FAANG Thinking (VERY IMPORTANT 🔥)


Companies like:

Google
Amazon
Netflix

👉 They NEVER design for only one goal

They design for ALL 3 together:

Scalability → Handle traffic
Availability → Stay online
Reliability → Give correct result

🏗️ 4️⃣ How They Combine Everything (REAL SYSTEM THINKING)

Example system:

User Request
   ↓
Load Balancer (Availability)
   ↓
Microservices (Scalability)
   ↓
Cache (Scalability + Availability)
   ↓
Kafka (Scalability + Reliability)
   ↓
Database (Reliability + Replication)
   ↓
Circuit Breaker + Retry (Availability + Reliability)

🎯 5️⃣ Interview Answer (VERY STRONG 🔥)

If asked:

👉 “Difference between Availability, Reliability, Scalability?”

Say:

“Availability ensures the system is always up and accessible. Reliability ensures the system always produces correct and consistent results. Scalability ensures the system can handle increasing load without performance degradation. In real systems, we combine all three using patterns like load balancing, caching, replication, idempotency, and asynchronous processing.”

🧠 FINAL MEMORY TRICK
Availability → UP system
Reliability → CORRECT system
Scalability → BIG system

🚀 If you want next level

I can give you:

👉 “
Real FAANG system design interview questions using these 3 concepts”
👉 OR “
One full system (like WhatsApp/Instagram) mapped with all patterns”

Just say 👍