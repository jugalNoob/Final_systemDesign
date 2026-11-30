make desgin ascii  

Got it — here’s your Token Bucket Rate Limiter design in clean ASCII (interview-ready) 👇

🧱 Full System Design (ASCII)
                +------------------+
                |      👤 User      |
                +--------+---------+
                         |
                         v
               +----------------------+
               |   Rate Limiter       |
               |   (Token Bucket)     |
               +----------+-----------+
                          |
          +---------------+----------------+
          |                                |
          v                                v
+---------------------+        +----------------------+
|   Tokens Available  |        |   No Tokens Left     |
|       (>=1)         |        |       (0)            |
+----------+----------+        +----------+-----------+
           |                              |
           v                              v
+---------------------+        +----------------------+
|  Forward Request    |        |   Reject Request     |
|  to Server          |        |   (HTTP 429)         |
+----------+----------+        +----------------------+
           |
           v
     +------------+
     |  Server    |
     +------------+

🪣 Token Bucket Internal Working
        +--------------------------+
        |     TOKEN BUCKET         |
        |--------------------------|
        | Capacity: 5 tokens       |
        | Current: 0 → 5           |
        +------------+-------------+
                     ^
                     |
             +------------------+
             |    Refiller      |
             |  +3 tokens/sec   |
             +------------------+

🔄 Flow Example (Step-by-Step)
Time = 0s
Bucket = [● ● ● ● ●]  (5 tokens)

User sends 5 requests:
→ All allowed
Bucket = [ ] (0 tokens)

User sends 1 more request:
→ ❌ Rejected (429)

Time = 1s
Refiller adds 3 tokens
Bucket = [● ● ●]

Next 3 requests:
→ ✅ Allowed
Bucket = [ ]

🚀 Redis-Based Distributed Design (Advanced)
                +------------------+
                |      👤 User      |
                +--------+---------+
                         |
                         v
                +-------------------+
                |   API Gateway     |
                +--------+----------+
                         |
                         v
                +-------------------+
                | Rate Limiter      |
                | (Node.js Service) |
                +--------+----------+
                         |
                         v
                +-------------------+
                |     Redis         |
                |-------------------|
                | tokens:userId     |
                | lastRefillTime    |
                +-------------------+
                         |
                         v
                    +---------+
                    | Server  |
                    +---------+

💡 One-line Interview Summary
Token Bucket allows burst traffic using stored tokens,
and controls rate using refill mechanism.
