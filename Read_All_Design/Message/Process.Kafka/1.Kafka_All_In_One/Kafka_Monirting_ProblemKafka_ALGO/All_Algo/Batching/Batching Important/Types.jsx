⏳ Time-based batching (important in real systems)

Sometimes we don’t wait for size, we also use time:

setInterval(() => {
    if (batch.length > 0) {
        flushBatch();
    }
}, 5000); // every 5 sec

🧠 Types of batching
1️⃣ Size-based batching
send when 100 items collected

2️⃣ Time-based batching
send every 5 seconds

3️⃣ Hybrid batching (REAL SYSTEMS)
send when:
- batch size = 100 OR
- time = 5 seconds

⚡ Simple analogy

Think like Uber pooling 🚗

Instead of sending 1 car per person ❌
You group passengers → 1 car for many people ✅
🔥 Where batching is used in real backend
Kafka consumers 📩
Redis pipeline writes ⚡
Logging systems 📊
Analytics systems (Google Analytics style)
Email sending systems 📧
Payment processing systems 💳
🧠 One-line interview answer

👉 “Batching algorithm groups multiple small operations into a single large operation to reduce overhead, improve throughput, and optimize system performance.”