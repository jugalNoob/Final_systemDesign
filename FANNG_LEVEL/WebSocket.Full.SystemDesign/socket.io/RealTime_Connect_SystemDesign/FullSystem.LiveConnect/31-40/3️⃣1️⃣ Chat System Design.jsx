3️⃣1️⃣ Chat System Design3️⃣1️⃣ Chat System Design

Architecture:

Users
 ↓
WebSocket Gateway
 ↓
Redis Pub/Sub
 ↓
Kafka
 ↓
Consumers
 ↓
MongoDB

Why MongoDB?

Because chat is:

High write
Flexible schema
Fast scaling