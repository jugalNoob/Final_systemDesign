In Apache Kafka, an offset is simply:

A message number inside a partition.

Kafka stores every message in order.

Example:

Partition-0

Offset 0 = "login"
Offset 1 = "payment"
Offset 2 = "order"
Offset 3 = "logout"

Each message gets a unique number.

Why Offsets Are Important

Offsets help Kafka know:

✅ Which messages were already read
✅ Which messages are remaining
✅ Where consumer should continue

Easy Real-Life Example

Imagine watching a long movie.

You stop movie at:

1 hour 22 minutes

Later you resume from same place.

That timestamp is like Kafka offset.

Kafka consumer also says:

"I already processed messages until offset 200"

Then it continues from:

offset 201