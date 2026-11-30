2️⃣2️⃣ Backpressure Problem

Producer faster than consumer.

Example:

100K msgs/sec incoming
Consumer handles 10K/sec

Queue grows infinitely.

Solution

Use:

Rate limiting
Kafka partitions
Buffer control
Drop policy
Retry queues