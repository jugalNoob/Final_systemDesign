🧠 3. CDC (Change Data Capture)
📦 Idea

Automatically capture DB changes and send to Kafka

🔄 Flow
DB change →
   CDC tool (Debezium) →
   Kafka →
   Consumers

Example:
INSERT user →
CDC →
Kafka event generated automatically

✅ Use case
legacy systems
syncing DB → Kafka
data pipelines
analytics
✅ Pros
no code change
automatic
works with existing DB
❌ Cons
less control
complex setup
depends on DB logs

| Feature              | Outbox       | Event Sourcing    | CDC            |
| -------------------- | ------------ | ----------------- | -------------- |
| Source of truth      | DB           | Events            | DB             |
| Complexity           | Medium       | High              | Medium         |
| Control              | High         | High              | Low            |
| Data loss protection | Yes          | Yes               | Yes            |
| Use case             | APIs + Kafka | Financial systems | Data pipelines |
| Requires code        | Yes          | Yes               | No (mostly)    |



