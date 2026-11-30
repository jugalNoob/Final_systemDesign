🔹 2️⃣ Execution Flow

BullMQ FlowProducer (Step Function)

Parent Job (orderFlow)
       │
       ▼
Validate Step ──> Payment Step ──> Email Step

Each step runs after the previous succeeds.
Failures stop child jobs (unless retries are configured).
Good for business-critical workflows.
Fan-Out Pattern
Event Published
       │
 ┌─────┼─────┬─────┐
 ▼     ▼     ▼
Service1 Service2 Service3

One event → multiple consumers run in parallel.
No step ordering.
Good for analytics, logging, notifications

