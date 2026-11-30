🌐 03_Multi_Region_Systems
🔹 Multi-Region Architecture
            Global Users
                 │
                 ▼
        Geo Load Balancer
         │           │
         ▼           ▼
   India Region   US Region
       │               │
       ▼               ▼
     DB (Leader)   DB (Replica)

🔹 Failover
India Region ❌ DOWN
        │
        ▼
Traffic → US Region ✅
