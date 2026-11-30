Reliability Questions
What is at-most-once delivery?
What is at-least-once delivery?
What is exactly-once delivery? 


Which delivery guarantee is safest?
Which delivery guarantee is fastest?
What causes duplicate messages?


How Kafka prevents data loss?
Difference between reliability and performance?
When to use exactly-once?
Real-world example of at-least-once?




1️⃣ What is At-Most-Once Delivery?

In Apache Kafka, at-most-once means:

Message is delivered maximum one time.

Possible result:

✔ No duplicates
❌ Possible message loss

Example:

Consumer crashes before processing
Message lost

Fast but less reliable.

2️⃣ What is At-Least-Once Delivery?

At-least-once means:

Message will be delivered at least one time.

Possible result:

✔ No message loss
❌ Duplicate messages possible

Example:

Consumer processes message
Offset not committed
Consumer retries again
Duplicate created

Most commonly used delivery mode.

3️⃣ What is Exactly-Once Delivery?

Exactly-once means:

Message is processed only one time.

Result:

✔ No duplicates
✔ No data loss

Used for critical systems like:

banking
payments
financial transactions
4️⃣ Which Delivery Guarantee is Safest?

Safest:

Exactly-once delivery

Because:

✔ no duplicates
✔ no data loss

Most reliable option.

5️⃣ Which Delivery Guarantee is Fastest?

Fastest:

At-most-once

Because system does not retry messages.

But:

Possible data loss
6️⃣ What Causes Duplicate Messages?

Duplicates usually happen because of:

✔ retries
✔ consumer crash
✔ network failure
✔ offset commit failure

Example:

Message processed
Crash before offset commit
Kafka sends same message again
7️⃣ How Kafka Prevents Data Loss?

Kafka prevents data loss using:

✔ replication
✔ ISR
✔ ACKs
✔ offset commits
✔ retries

Example:

Leader broker crashes
Replica becomes new leader
Data still safe
8️⃣ Difference Between Reliability and Performance
Reliability	Performance
Data safety	Speed
More checks	Faster processing
Safer	Higher throughput
High Reliability

Example:

acks=all
replication
exactly-once

Safer but slower.

High Performance

Example:

acks=0
less waiting

Faster but risky.

9️⃣ When to Use Exactly-Once?

Use exactly-once when duplicates are dangerous.

Examples:

✔ banking
✔ payments
✔ wallet systems
✔ stock trading

Because:

Duplicate processing can cause money issues
🔟 Real-World Example of At-Least-Once

Example:

Food Delivery Notification

Flow:

Order placed
Notification sent
Retry happens
User receives same notification twice

Duplicate notification is acceptable.

But:

Order data is not lost

That is why many systems use at-least-once delivery.

Easy Interview Summary
Delivery Type	Duplicate	Data Loss
At-most-once	No	Possible
At-least-once	Possible	No
Exactly-once	No	No

Exactly-once is safest.
At-most-once is fastest.
At-least-once is most commonly used in real systems.