🔥 What your diagram is showing
🧠 Core Idea: Token Bucket Algorithm
Bucket has capacity = 5 tokens
Tokens are added at 3 tokens/sec (refiller)
Each request consumes 1 token
⚙️ Flow (based on your drawing)
1. 👤 User sends request

➡️ Request goes to Rate Limiter (Token Bucket)

2. 🪣 Token Bucket Check
If token available ✅
→ Allow request → go to server
If no token ❌
→ Reject request (429 Too Many Requests)
3. 🔄 Refiller (Important part in your diagram)

Continuously adds tokens:

+3 tokens per second


Max limit:

Capacity = 5 tokens

📊 Example Scenario (VERY IMPORTANT)
Initial state:
Bucket = 5 tokens (full)

Burst traffic:
User sends 5 requests instantly
→ All allowed (tokens → 0)

Next request:
User sends 6th request
→ Rejected ❌ (no tokens)

After 1 second:
Refiller adds 3 tokens
→ Bucket = 3

Now:
Next 3 requests → allowed

⚡ Why this is powerful (Interview GOLD)
✅ Handles burst traffic

Unlike fixed window:

Allows sudden spikes (burst = 5 requests)
✅ Smooth rate control
After burst → controlled by refill rate
✅ Prevents server overload
Protects your backend (your "server" box)
🧱 Real System Design Mapping (Your Diagram → Production)
Your blocks → Real components

| Diagram Part | Real System                       |
| ------------ | --------------------------------- |
| User         | Client / API caller               |
| Token Bucket | Redis / In-memory limiter         |
| Refiller     | Background job / time calculation |
| Server       | Node.js API / Microservice        |


🚀 Real Node.js + Redis Implementation
🔥 Key Idea:

Use Redis to store:

token count
last refill timestamp
Pseudocode:


⚠️ Common Mistakes (VERY IMPORTANT)
❌ Mistake 1: Not handling floating tokens
Always allow decimals internally
❌ Mistake 2: No atomic operation
Use Redis Lua script in production (to avoid race conditions)
❌ Mistake 3: No TTL
Add expiry:
EXPIRE bucket:userId 60

🔥 Token Bucket vs Other Algorithms


| Algorithm      | Burst | Smooth | Use Case                        |
| -------------- | ----- | ------ | ------------------------------- |
| Fixed Window   | ❌     | ❌      | Simple APIs                     |
| Sliding Window | ❌     | ✅      | Better accuracy                 |
| Token Bucket   | ✅     | ✅      | **Best for APIs (you used 👍)** |
| Leaky Bucket   | ❌     | ✅      | Traffic shaping                 |



