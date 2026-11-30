Why Commit After Processing?

Wrong:

Read Message
Commit Offset
Save to DB ❌

If DB fails:

Message Lost

Kafka thinks it was processed.

Correct:

Read Message
Save to DB ✅
Commit Offset ✅

Now Kafka knows the message is safely processed.

Easy Real-Life Example

Imagine a 100-page book.

You stop reading at:

Page 45

You put a bookmark there.

The bookmark is the offset.

Tomorrow you open the book:

Start from Page 46

Not Page 1.

Kafka offsets work exactly like that bookmark.

Interview Answer

Offset is the unique position of a message within a Kafka partition. Kafka uses offsets to track consumption progress, recover from failures, calculate consumer lag, replay messages, and resume processing after restarts. Consumer groups commit offsets to Kafka's internal __consumer_offsets topic, allowing reliable and fault-tolerant message processing.