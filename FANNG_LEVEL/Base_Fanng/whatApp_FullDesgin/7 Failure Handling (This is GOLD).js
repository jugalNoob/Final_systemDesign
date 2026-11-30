🧨 Step 7: Failure Handling (This is GOLD)

Mention 2–3 cases:

❗ Redis down

👉 Fallback to DB (slower but safe)

❗ User offline

👉 Store messages → deliver later

❗ Duplicate messages

👉 Use idempotency key

👉 Example line:

“We ensure reliability by storing messages in DB and using retry mechanisms.”