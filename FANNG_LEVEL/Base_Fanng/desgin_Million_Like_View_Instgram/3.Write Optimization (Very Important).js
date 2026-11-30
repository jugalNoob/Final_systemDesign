🔥 Step 3: Write Optimization (Very Important)

Millions of users clicking like = problem

👉 Solution: Batch writes

❌ Bad:

Every like → DB write

✅ Good:
Increment in Redis
INCR post:likes:101

Background worker updates DB every few seconds

👉 This reduces DB load massively