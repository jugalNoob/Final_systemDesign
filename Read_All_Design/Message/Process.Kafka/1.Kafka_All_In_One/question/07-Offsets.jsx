07-Offsets
Offset Questions
What is offset in Kafka?
Why are offsets important?
How Kafka tracks consumer progress?
What is offset commit?
What is replay in Kafka?
What is recovery in Kafka?
What happens after consumer crash?
How consumer resumes from last offset?
Can Kafka re-read old messages?
Why offsets make Kafka reliable?


1️⃣ What is Offset in Kafka?

In Apache Kafka, offset means:

The position number of a 
message inside a partition.

Example:

Offset 0 → Login
Offset 1 → Payment
Offset 2 → Order

Each message gets a unique number.

2️⃣ Why Are Offsets Important?

Offsets help Kafka:

✔ track messages
✔ resume after crash
✔ replay old messages
✔ avoid missing data

Offsets are like checkpoints.

3️⃣ How Kafka Tracks Consumer Progress?

Kafka stores:

Last processed offset

Example:

Consumer processed until offset 500

Kafka remembers:

Current offset = 500

Next reading starts from:

offset 501


4️⃣ What is Offset Commit?

Offset commit means:

Saving consumer reading position.

Example:

Processed offset = 300

Kafka stores:

Committed offset = 300

Used for recovery and restart.

5️⃣ What is Replay in Kafka?

Replay means:

Reading old messages again.

Example:

Read again from offset 0

Useful for:

fixing bugs
rebuilding database
analytics
cache recovery


6️⃣ What is Recovery in Kafka?

Recovery means:

Restoring system after failure using stored Kafka messages.

Example:

Database crashed ❌
Replay Kafka messages ✅
Restore data ✅

Kafka helps recover systems safely.

7️⃣ What Happens After Consumer Crash?

Kafka already saved last committed offset.

Example:

Last committed offset = 700

After restart:

Resume from offset 701

No need to start from beginning.

8️⃣ How Consumer Resumes From Last Offset?

Flow:

Consumer reads messages
        ↓
Kafka stores committed offset
        ↓
Consumer crashes
        ↓
Consumer restarts
        ↓
Kafka returns last offset
        ↓
Continue from next offset




9️⃣ Can Kafka Re-read Old Messages?

✅ Yes.

Kafka keeps old messages for retention time.

Example:

Replay from offset 0

Consumers can read old events again.

This is a powerful Kafka feature.

🔟 Why Offsets Make Kafka Reliable?

Offsets help Kafka:

✔ avoid data loss
✔ recover after crash
✔ replay old data
✔ track processing
✔ support distributed systems

Without offsets:

Consumers may lose track of messages

Offsets are one of the main reasons Apache Kafka is reliable and scalable.