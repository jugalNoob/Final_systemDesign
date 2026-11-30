🧠 3️⃣ Rebalancing Issue
❓ Scenario:

“What happens when a new consumer joins a group?”

🔥 Answer:

👉 Kafka triggers rebalancing

Partitions redistributed among consumers

⚠️ Problem:
Temporary pause in consumption
✅ Solution:
Use cooperative rebalancing
Avoid frequent joins/leaves
🎯 Interview Answer:

“When a consumer joins or leaves, Kafka rebalances partitions across the group, which can temporarily pause consumption. This can be optimized using cooperative rebalancing strategies.”