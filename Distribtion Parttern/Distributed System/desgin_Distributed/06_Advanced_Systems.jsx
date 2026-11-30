🔴 06_Advanced_Systems
🔹 Failure Handling
Client Request
   │
   ▼
Service A
   │
   ├── Success ✔
   │
   └── Failure ❌
          │
          ▼
      Retry System
          │
          ▼
     Circuit Breaker


     🔹 System Bottleneck
High Traffic
   │
   ▼
API Server ❌ (Overloaded)

Fix:
✔ Add Load Balancer
✔ Add Cache
✔ Scale horizontally