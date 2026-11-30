
🔄 Flow Example (Step-by-Step)
Incoming requests (burst):
[ R1 R2 R3 R4 R5 R6 R7 ]

Bucket capacity = 5

Step 1:
Bucket = [R1 R2 R3 R4 R5]
→ R6, R7 ❌ rejected (queue full)

Step 2 (processing starts):
Leak rate = 3 req/sec

After 1 sec:
Processed → R1, R2, R3
Remaining → [R4 R5]

After next sec:
Processed → R4, R5
Bucket empty


⚙️ Key Behavior (IMPORTANT)
✔ Requests are processed at constant rate
✔ Burst traffic is SMOOTHED
❌ No burst allowed beyond capacity
❌ Extra requests are dropped