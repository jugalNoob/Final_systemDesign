🧠 3️⃣ ISR (In-Sync Replicas)

👉 ISR = replicas that are fully synced with leader

📌 Example:
Partition 0:

Leader → Broker 1
ISR → Broker 2, Broker 3

🔥 Important:
Only ISR can become leader
Keeps data consistent
⚠️ If replica slow:
Removed from ISR
💡 Interview Line:

“ISR ensures that only fully synced replicas participate in leader election, maintaining data consistency.”