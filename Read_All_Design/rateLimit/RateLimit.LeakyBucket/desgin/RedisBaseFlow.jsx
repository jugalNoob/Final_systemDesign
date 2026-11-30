🔄 🔥 END-TO-END FLOW
1. User sends request
2. API Gateway receives request
3. Rate Limiter checks queue size

4A. If queue NOT full:
    → Push request to Redis queue

4B. If queue FULL:
    → Reject (HTTP 429)

5. Worker pulls requests at fixed rate

6. Request processed → DB

7. System remains stable (no spikes)


⚙️ 🔥 CONFIGURATION LAYER
Capacity      = 10,000 requests
Leak Rate     = 500 req/sec
Workers       = 10 nodes
Queue Type    = Redis List / Streams / Kafka
