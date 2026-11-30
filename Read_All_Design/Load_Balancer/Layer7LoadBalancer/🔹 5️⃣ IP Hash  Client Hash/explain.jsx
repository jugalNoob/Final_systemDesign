Great — now you’re covering all major load balancing strategies 🔥
Let’s make IP Hash / Client Hash very simple + interview-ready.

🧠 What is IP Hash (Client Hash)?

👉
IP Hash sends the same client to the same server
 every time using a hash function.

⚙️ How It Works
Step-by-step:
1. Client sends request
2. Load balancer takes client IP
3. Apply hash function
4. Map result → specific server
5. Always send that client to same server

🔢 Example
🎯 Servers:
Server A
Server B
Server C

Clients:
Client IP: 192.168.1.10 → hash → Server B
Client IP: 192.168.1.11 → hash → Server A
Client IP: 192.168.1.12 → hash → Server C


👉 Next time same IP comes:

192.168.1.10 → ALWAYS → Server B

📦 ASCII Diagram
            Load Balancer
                  │
      ┌───────────┼───────────┐
      ▼           ▼           ▼
   Server A    Server B    Server C
      ▲           ▲           ▲
      │           │           │
   IP1 → A     IP2 → B     IP3 → C

🔁 Formula (Concept)
serverIndex = hash(clientIP) % totalServers


👉 This decides server

🚀 Why Use IP Hash?
✅ Session Stickiness

👉 Same user → same server

Used in:

Login sessions
Shopping carts
Chat apps
⚡ Real Example

User logs in:

Login → Server B
Next request → Server B
Cart → Server B


👉 No need to fetch session from DB every time

❗ Important Limitation
❌ Uneven distribution
Many users from same ISP/IP range
→ Same server overload ❌

❌ Problem when server changes
If server removed/added
→ Hash changes
→ Users shift servers ❌

🔥 Better Version

👉 Consistent Hashing

✔ Minimizes redistribution
✔ Used in:

Distributed systems
Caching (Redis cluster)
🔁 Comparison (Quick)


| Method      | Key Idea           |
| ----------- | ------------------ |
| Round Robin | Order              |
| Least Conn. | Load               |
| WRR         | Capacity           |
| WLC         | Load + Capacity    |
| IP Hash     | Client identity 🔥 |


🎯 Interview One-Liner

👉
“IP Hash uses the client’s IP to deterministically route requests to the same server, ensuring session persistence.”

💡 Memory Trick
IP Hash = Same User → Same Server
