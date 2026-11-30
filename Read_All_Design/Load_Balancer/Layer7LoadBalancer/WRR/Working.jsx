🧠 What is Weighted Round Robin?

👉
WRR distributes requests based on predefined 
weights assigned to each server.

👉 More powerful server = higher weight = more requests

⚙️ How It Works (Step-by-Step)
🎯 Assume:
Server A → weight = 3
Server B → weight = 1

🔁 Request Distribution

WRR will follow this pattern:

A → A → A → B → A → A → A → B → ...


👉 Repeat this cycle continuously

📦 ASCII Flow
          Load Balancer
                │
        ┌───────┴───────┐
        ▼               ▼
   Server A (3x)   Server B (1x)

🔄 Internal Logic (Simple Thinking)

Think like a list:

[ A, A, A, B ]


👉 Load balancer just loops over this list:

Req1 → A
Req2 → A
Req3 → A
Req4 → B
Req5 → A
...

⚡ Real Example
Suppose 8 requests come:
Req1 → A
Req2 → A
Req3 → A
Req4 → B
Req5 → A
Req6 → A
Req7 → A
Req8 → B

🚀 Why Use WRR?

👉 Because servers are not equal

Example:

Server A → 8 CPU cores
Server B → 2 CPU cores


👉 So:

A gets more traffic
B gets less traffic

❗ Important Point

👉 WRR is:

STATIC


👉 It does NOT:

Check current load ❌
Check active users ❌
Check response time ❌
🔥 Compare with Others

