⚡ 6️⃣ Advanced Strategy (INTERVIEW LEVEL)
✅ Strategy 1: User-based Partitioning
key = userId

✔ Order per user
✔ Used in:

Instagram feed
Notifications
✅ Strategy 2: Random Partitioning
no key

✔ Max load balancing
❌ No ordering

✅ Strategy 3: Composite Key (ADVANCED)
key = `${userId}_${region}`

✔ Better distribution
✔ Still partial ordering

✅ Strategy 4: Custom Partitioning (RARE BUT POWERFUL)
const producer = kafka.producer({
  createPartitioner: () => ({ topic, partitionMetadata, message }) => {
    if (message.key === "VIP") return 0; // always partition 0
    return Math.floor(Math.random() * partitionMetadata.length);
  },
});
🚨 7️⃣ Common Mistakes (VERY IMPORTANT)

❌ Using random key when ordering needed
❌ Using same key for everything → hot partition
❌ Too few partitions → bottleneck
❌ Changing partition count later (breaks hashing)

🔥 8️⃣ Real System Design Example
Instagram-like system
User Post Event
   ↓
Producer (key = userId)
   ↓
Kafka Topic (posts, 10 partitions)
   ↓
Consumers
   ↓
Feed Service

👉 Why?

Same user posts → ordered
Different users → distributed
⚡ 9️⃣ When to Increase Partitions

Increase when:

Consumer lag high
CPU low but queue large
Need more parallelism
🧠 Final Interview Answer (short version)

If interviewer asks:

👉 “How do you design partitioning?”

Say:

“I choose partition key based on ordering requirement. For example, in an order system, I use userId as key so all events for a user go to the same partition. Kafka uses hash(key) to assign partitions. This ensures ordering while still allowing horizontal scalability across partitions.”