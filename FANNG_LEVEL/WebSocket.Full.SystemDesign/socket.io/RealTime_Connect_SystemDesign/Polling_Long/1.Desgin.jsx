2️⃣ Long Polling System Design2️⃣ Long Polling System Design
+-------------+
|   Client    |
+-------------+
       |
       | Request
       v
+-------------+
| API Server  |
+-------------+
       |
       | Hold connection
       |
       | New event arrives
       v
+-------------+
| Database    |
+-------------+

Server responds only when update exists

Client reconnects again
Better Than Polling
Less requests
Lower traffic
Better realtime feeling
Problem
Too many open HTTP connections
Memory overhead
Reconnect cost