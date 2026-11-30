🏗️ Step 2: High-Level Design (HLD)

Draw or say:

Client (Mobile App)
        ↓
Load Balancer
        ↓
WebSocket Server (Real-time)
        ↓
-------------------------
| Redis (fast layer)    |
| Kafka (queue)         |
| Database (storage)    |
-------------------------

Explain simply:
Client connects via WebSocket (real-time)
Server handles message
Redis → fast operations (presence, routing)
Kafka → async processing
DB → permanent storage

👉 Keep explanation simple.