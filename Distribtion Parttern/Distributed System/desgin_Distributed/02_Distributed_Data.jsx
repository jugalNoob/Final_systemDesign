🧱 02_Distributed_Data — Sharding + Replication
🔹 Sharding
Users Table

Shard 1 → Users A–M
Shard 2 → Users N–Z

Client → Hash(key) → Select shard

🔹 Replication
        Leader
          │
   ┌──────┼──────┐
   ▼      ▼      ▼
Follower F1   F2   F3

Writes → Leader  
Reads → Followers