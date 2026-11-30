Good — this is a high-level system design topic used in real companies.
Let’s break Outbox vs Event Sourcing vs CDC in a simple but deep way.

🧠 1. Outbox Pattern
📦 Idea
DB write + save event in same DB
→ worker sends event to Kafka

🔄 Flow
API →
   DB (users)
   DB (outbox_events)
        ↓
Worker →
   Kafka →
   Consumers

✅ Use case
signup → send email
order → notify shipping
payment → trigger billing
✅ Pros
no data loss
strong consistency
simple to implement

❌ Cons

extra table (outbox)

polling worker needed



