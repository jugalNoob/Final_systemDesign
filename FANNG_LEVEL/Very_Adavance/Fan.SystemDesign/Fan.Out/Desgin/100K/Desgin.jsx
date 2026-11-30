Perfect Jugal 🔥
Here is your FULL WORKING FLOW CHART of your production system — including:

Cluster

Homepage Preload

L1 Cache

L2 Redis

Redlock

Circuit Breaker

SWR

ETag

MongoDB

This is interview-ready.

🏗 1️⃣ COMPLETE SYSTEM FLOW (Startup + Request)
┌─────────────────────────────────────────────────────────┐
│                    SERVER START                         │
└─────────────────────────────────────────────────────────┘
                │
                ▼
      ┌─────────────────────┐
      │ Cluster Master Fork │
      │ Multiple Workers    │
      └──────────┬──────────┘
                 │
                 ▼
      ┌────────────────────────────┐
      │ Worker Boot                │
      │ → preloadHomePage()        │
      └──────────┬─────────────────┘
                 │
                 ▼
      ┌────────────────────────────┐
      │ Acquire Redis Lock         │
      │ SET lock:homepage NX EX 10 │
      └──────────┬─────────────────┘
                 │
        ┌────────┴────────┐
        │ Lock Success?    │
        └────────┬────────┘
           Yes          No
            │            │
            ▼            ▼
   ┌────────────────┐    │
   │ Fetch from DB  │    │
   │ (limit + 1)    │    │
   └───────┬────────┘    │
           │             Exit
           ▼
   ┌────────────────┐
   │ Save in Redis  │
   │ TTL 300 sec    │
   └───────┬────────┘
           ▼
   ┌────────────────┐
   │ Save in L1     │
   └────────────────┘


Homepage is now HOT 🔥