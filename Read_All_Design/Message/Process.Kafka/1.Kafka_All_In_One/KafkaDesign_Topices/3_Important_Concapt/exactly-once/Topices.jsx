Is this "Exactly Once"?

This design provides effectively exactly-once processing for most real-world backend systems:

✅ No duplicate client requests (Redis idempotency)
✅ No partial database writes (MongoDB transaction)
✅ No lost events between database and Kafka (Outbox)
✅ No duplicate Kafka records from producer retries (idempotent producer)
✅ Durable Kafka writes (acks=-1)
✅ No duplicate consumer processing (Inbox pattern)
✅ Real-time client notification (SSE)


| Component               | Purpose                                            |
| ----------------------- | -------------------------------------------------- |
| Redis Idempotency       | Prevent duplicate API requests                     |
| MongoDB Transaction     | User + Outbox saved atomically                     |
| Outbox Pattern          | Prevent event loss between DB and Kafka            |
| Kafka `acks=-1`         | Wait for all in-sync replicas before acknowledging |
| Kafka `idempotent=true` | Prevent duplicate records from producer retries    |
| Inbox Pattern           | Prevent duplicate processing by consumers          |
| SSE                     | Deliver real-time updates to the client            |
