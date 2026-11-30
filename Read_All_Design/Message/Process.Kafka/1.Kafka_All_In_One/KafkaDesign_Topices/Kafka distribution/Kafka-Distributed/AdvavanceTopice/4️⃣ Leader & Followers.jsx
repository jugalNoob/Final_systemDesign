🧠 4️⃣ Leader & Followers

👉 Each partition has:

1 Leader → handles read/write
Followers → replicate data
📌 Example:
Partition 1:

Leader → Broker 2
Follower → Broker 1, Broker 3

🔥 Flow:
Producer → Leader
Leader → Followers (replication)
Consumer → Leader (usually)
