Interview Explanation

If asked what you've implemented:

Idempotency Key (Redis) → prevents duplicate API submissions.
Bloom Filter → reduces unnecessary MongoDB lookups.
Redis Distributed Lock → prevents concurrent duplicate user creation.
MongoDB Transaction + Outbox Pattern → guarantees database write and event persistence.
Kafka Worker → publishes outbox events asynchronously.

That's a strong end-to-end backend design pattern for high-scale systems.