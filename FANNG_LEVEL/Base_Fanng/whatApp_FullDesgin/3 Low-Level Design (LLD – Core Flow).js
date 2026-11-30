⚙️ Step 3: Low-Level Design (LLD – Core Flow)
📩 Message Send Flow

Step-by-step:

User A sends message
WebSocket server receives it
Check receiver (User B):
Case 1: User B is ONLINE
Get connection from Redis
Send message instantly via socket
Case 2: User B is OFFLINE
Store message in Redis (queue)
Save to DB
Deliver later

👉 That’s enough for LLD.