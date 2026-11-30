| Concept                     | Purpose                        | How It Works                                              | Where Used               | Kafka Usage                           | Risk if Not Used              | Interview Keyword       |
| --------------------------- | ------------------------------ | --------------------------------------------------------- | ------------------------ | ------------------------------------- | ----------------------------- | ----------------------- |
| **Graceful Degradation**    | Keep system running partially  | Return fallback (cache / partial data) when service fails | APIs, UI, microservices  | Serve stale data if consumer/DB fails | Full system crash             | “Fallback strategy”     |
| **Retry**                   | Recover from temporary failure | Retry failed request multiple times                       | API calls, DB calls      | Consumer retries message processing   | Data loss / failed ops        | “Retry mechanism”       |
| **Exponential Backoff**     | Prevent overload during retry  | Increase delay between retries (1s → 2s → 4s)             | External APIs, DB        | Kafka consumer retry strategy         | System overload               | “Backoff strategy”      |
| **Circuit Breaker**         | Stop hitting failing service   | Open circuit after failures, block requests               | Microservices, DB        | Stop consumer calling failing DB      | Cascading failure             | “Fail-fast protection”  |
| **Timeout**                 | Avoid waiting forever          | Fail request after time limit                             | APIs, DB, external calls | Consumer processing timeout           | Thread blocking / slow system | “Latency control”       |
| **Dead Letter Queue (DLQ)** | Handle failed messages         | Send failed events to separate topic                      | Messaging systems        | Kafka DLQ topic                       | Data loss / stuck processing  | “Failure isolation”     |
| **Idempotency**             | Prevent duplicate processing   | Same request → same result                                | Payments, APIs           | Handle duplicate Kafka messages       | Duplicate transactions        | “Exactly-once handling” |
| **Backpressure**            | Handle overload                | Slow down producer/consumer                               | Streaming systems        | Pause consumer / limit producer       | System crash                  | “Load control”          |
| **Replication**             | Data safety                    | Copy data across nodes                                    | Databases, Kafka         | Kafka partition replication           | Data loss on crash            | “Fault tolerance”       |
| **Leader Election**         | Maintain availability          | New leader chosen on failure                              | Distributed systems      | Kafka ISR leader election             | System downtime               | “High availability”     |






--------------------------------------------------------------
Component         Strategy
--------------------------------------------------------------
Redis             Fallback + Circuit Breaker + Local Cache // complete
Kafka             Retry + DLQ + DB fallback  // complete
Elasticsearch     Degrade + Reindex later
Cassandra         Replication + Cache fallback 
mongoDbQuaray      CircuitBreaker + Retry +Timeout // complete
MongoDB           Replica Set + Retry + Read Fallback  // complete
Node.js API       Timeout + Circuit Breaker + Graceful Degrade 
BullMQ            Retry + Backoff + Dead Jobs Handling // complete 
--------------------------------------------------------------





🚀 🔥 COMPLETE FAILURE HANDLING MATRIX (PRODUCTION LEVEL)


--------------------------------------------------------------
Component         Strategy
--------------------------------------------------------------
Redis             Fallback + Circuit Breaker + Local Cache
Kafka             Retry + DLQ + DB fallback
Elasticsearch     Degrade + Reindex later
Cassandra         Replication + Cache fallback
MongoDB           Replica Set + Retry + Read Fallback
Node.js API       Timeout + Circuit Breaker + Graceful Degrade
BullMQ            Retry + Backoff + Dead Jobs Handling
--------------------------------------------------------------
