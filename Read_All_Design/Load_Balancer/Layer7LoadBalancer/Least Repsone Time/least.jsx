✅ Correct Meaning: Least Response Time

👉
Least Response Time sends the request to the server that is responding the fastest (lowest latency), often combined with least active connections.

🧠 Simple Explanation

Load balancer checks:

1. Which server is fastest? (low response time)
2. Which server is less busy? (optional)


👉 Then sends request there

🔢 Example
Servers:
Server A → response time = 200ms, active = 5
Server B → response time = 100ms, active = 6
Server C → response time = 50ms,  active = 3


👉 Best server:

➡ Server C (fastest response 🔥)

📦 ASCII Diagram
            Load Balancer
                  │
     ┌────────────┼────────────┐
     ▼            ▼            ▼
 Server A      Server B      Server C
 (200ms)       (100ms)       (50ms)
                                ▲
                                │
                        Request goes here

🔁 Flow
1. Request comes
2. Measure response time of servers
3. Compare latency
4. Pick fastest server
5. Send request

🚀 Why It’s Powerful

👉 Compared to others: