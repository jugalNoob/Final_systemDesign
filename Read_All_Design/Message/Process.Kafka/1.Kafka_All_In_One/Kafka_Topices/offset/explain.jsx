In Apache Kafka, an offset is:

The position number of a
 message inside a partition.

::-::Simple Meaning


Offset = Message ID / Position

Kafka uses offsets to track:

which messages are stored

which messages consumer already read




Example

Suppose topic partition contains:

| Offset | Message          |
| ------ | ---------------- |
| 0      | order-created    |
| 1      | payment-success  |
| 2      | email-send       |
| 3      | inventory-update |



::-:: Important Thing

Offsets exist:

PER PARTITION

NOT globally.




::-:: Visualization

Partition-0

Offset-0 → order1
Offset-1 → order2
Offset-2 → order3
Offset-3 → order4

Kafka appends messages continuously.
:::::::::::::::

Consumer Uses Offset

Consumer remembers:

"Which message did I already process?"

Example:

Current offset = 2

Meaning:

Consumer processed messages up to offset 2

Next read starts from:

Offset-3

Real Example

Suppose:

Consumer crashes

Kafka stores offset.

When consumer restarts:

Resume from last offset

This is why Kafka is reliable.



::::::::::::::---::::::::::::


Very Important Concept

Kafka does NOT delete messages immediately after consumer reads them.

Instead:

Kafka keeps messages for retention time

Example:

1 day
7 days
30 days

Consumers can replay old messages using offsets.


Example Replay

:-:Suppose consumer processed:

Offset-100

:-: You can reset consumer to:

Offset-50

:-: Then reprocess old events.

Very powerful feature.

:-:Offset Commit

After processing message:

Consumer commits offset

Meaning:

"I successfully processed this message"
If Offset NOT Committed

Kafka may send same message again.

This is called:

At-least-once delivery


Simple Real-World Analogy

Think of:

Partition = Notebook
Offset = Line number

Example:

Line-0
Line-1
Line-2

Consumer remembers:

"I already read until line-2"