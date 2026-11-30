🚀 📘 00_Fundamentals — Core Concepts Diagram
🔹 CAP Theorem
           ┌──────────────┐
           │ DISTRIBUTED  │
           │   SYSTEM     │
           └──────┬───────┘
                  │
   ┌──────────────┼──────────────┐
   ▼              ▼              ▼
Consistency   Availability   Partition Tolerance

C → All nodes same data  
A → System always responds  
P → Works even if network breaks

🔹 Consistency Models
Client
  │
  ▼
Write → Node A
  │
  ├── Sync → Node B (Strong Consistency)
  │
  └── Async → Node B (Eventually Consistent)