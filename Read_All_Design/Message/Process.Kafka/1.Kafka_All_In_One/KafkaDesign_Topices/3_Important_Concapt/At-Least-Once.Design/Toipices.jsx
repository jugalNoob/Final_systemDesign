Where this pattern is commonly used

This design is a good fit for:

User registration events
Order processing (with duplicate handling in the application)
Email notification pipelines
Audit logs
Payment event processing (combined with idempotent writes)
Microservice event communication

It provides a strong durability guarantee by relying on Kafka's replicated log and committing consumer offsets only after the database write succeeds. The trade-off is that if a failure occurs after the database write but before the offset commit, the same message may be processed again, so consumers should ideally make writes idempotent if duplicates are a concern.


| Feature                       | Status |
| ----------------------------- | ------ |
| No message loss               | ✅      |
| Kafka replication (`acks=-1`) | ✅      |
| Consumer retries              | ✅      |
| Retry on MongoDB failure      | ✅      |
| Duplicate processing possible | ✅      |
| Exactly once                  | ❌      |
