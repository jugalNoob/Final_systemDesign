



              ┌──────────────┐
              │   Client     │
              └──────┬───────┘
                     ▼
            ┌────────────────┐
            │ Load Balancer  │
            └──────┬─────────┘
                   ▼
        ┌─────────────────────────┐
        │ Node.js Worker          │
        └──────┬──────────────────┘
               ▼
        ┌─────────────────────────┐
        │ ETag Check              │
        └──────┬──────────────────┘
               ▼
        ┌─────────────────────────┐
        │ L1 Cache (Memory)       │
        └──────┬──────────────────┘
               ▼
        ┌─────────────────────────┐
        │ Redis Cache (L2)        │
        └──────┬──────────────────┘
               ▼
        ┌─────────────────────────┐
        │ In-Flight Request Map   │  🔥
        └──────┬──────────────────┘
               ▼
        ┌─────────────────────────┐
        │ Circuit Breaker         │
        └──────┬──────────────────┘
               ▼
        ┌─────────────────────────┐
        │ MongoDB (Sharded)       │
        └──────┬──────────────────┘
               ▼
        ┌─────────────────────────┐
        │ Cache Write (Redis + L1)│
        └─────────────────────────┘



Client
   │
   ▼
Load Balancer
   │
   ▼
Node.js Worker
   │
   ▼
Generate cacheKey + ETag
   │
   ▼
ETag match?
   ├── Yes → 304 ✅
   └── No
        │
        ▼
L1 Cache (Memory)
   ├── Hit → Return ✅
   └── Miss
        │
        ▼
Redis Cache
   ├── Hit → Return ✅
   └── Miss
        │
        ▼
🔹 Check In-Flight Map (IMPORTANT)
   ├── Exists → Await same promise ✅
   └── New request
        │
        ▼
Circuit Breaker → MongoDB
        │
        ▼
Fetch limit + 1
        │
        ▼
Save Redis (TTL + jitter)
        │
        ▼
Save L1 Cache
        │
        ▼
Resolve all waiting requests
        │
        ▼
Return Response
