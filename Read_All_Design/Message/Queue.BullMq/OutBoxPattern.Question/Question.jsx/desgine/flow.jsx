🔥 COMPLETE FLOW
Client
   ↓
POST /register
   ↓
MongoDB Transaction
   ↓
User Created
Outbox Event Created
   ↓
Outbox Processor (every 5 sec)
   ↓
BullMQ Queue (Redis)
   ↓
Worker
   ↓
Email Sent

🧠 WHY THIS IS POWERFUL

Without Outbox:

User saved
App crashes before queue push
→ Email LOST ❌


With Outbox:

User saved
Outbox saved
App crashes
Restart
Outbox processor runs again
→ Email still sent ✅


🔥 That is real distributed system safety.

🏆 Interview-Level Explanation

I implemented the Outbox Pattern using MongoDB transactions.
Business data and event data are saved atomically.
A background processor reads pending events and publishes them to BullMQ backed by Redis.
This guarantees no message loss and ensures eventual consistency.