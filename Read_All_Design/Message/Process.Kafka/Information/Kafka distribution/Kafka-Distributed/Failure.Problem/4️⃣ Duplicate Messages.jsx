🧠 4️⃣ Duplicate Messages
❓ Scenario:

“Why do duplicates happen and how to handle?”

🔥 Cause:
Consumer crashes after processing but before committing offset
✅ Solution:
Idempotency
Use unique keys
Deduplication
Redis / DB check
Enable idempotent producer
🎯 Interview Answer:

“Duplicates occur in at-least-once delivery. I handle them using idempotent processing or deduplication strategies.”