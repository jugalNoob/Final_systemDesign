🔄 Step 5: Message Flow (Very Important)

Say clearly:

User → WebSocket → Redis (routing)
     → Kafka (async)
     → Database


👉 Explain:

Real-time delivery → Redis
Reliable processing → Kafka
Storage → DB