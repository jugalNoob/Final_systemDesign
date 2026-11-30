🧠 5️⃣ Leader Election (VERY IMPORTANT)

👉 When leader fails → new leader is chosen

📌 Scenario:
Leader (Broker 1) crashes


👉 Kafka selects:

New leader from ISR
🔥 Rule:

👉 Only ISR members can become leader

⚠️ If no ISR:
Data loss risk
Depends on config
💡 Interview Line:

“Kafka performs leader election from the ISR set to ensure consistency and minimize data loss.”

