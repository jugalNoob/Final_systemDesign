1️⃣ What is an Offset in Kafka?

An offset is a unique identifier for each message within a partition of a Kafka topic.

It’s basically the position of the message in that partition, like a “line number” in a file.

Offsets start from 0 and increase sequentially.

🔹 Example
Topic: signUp_user (Partition 0)

Offset | Message
-------|------------------------
0      | { email: 'user1@example.com' }
1      | { email: 'user2@example.com' }
2      | { email: 'user3@example.com' }


Offset 0 → first message in the partition

Offset 1 → second message

And so on…


2️⃣ Why Offsets Are Important

.. Tracking Progress:

Kafka does not remove messages immediately after reading.

Offset tells Kafka where the consumer last left off.

.. Consumer Groups:

Each consumer group tracks its own offset per partition.

Allows multiple services to read the same topic independently.

.. Resuming:

If a consumer crashes, it can resume from last committed offset.



3️⃣ Offset in Code

In your consumer code:

await consumer.run({
  eachMessage: async ({ topic, partition, message }) => {
    const offset = message.offset;
    const value = message.value?.toString();

    console.log(`Partition: ${partition}, Offset: ${offset}, Value: ${value}`);
  }
});



message.offset → the offset of this message in its partition

partition → the partition number of the message

:: You can use this to:

Track progress

Debug processing order

Commit offsets manually if needed



4️⃣ Committing Offsets

By default, Kafka auto-commits offsets after a message is processed.

You can also commit manually for better reliability:

await consumer.commitOffsets([
  { topic: 'signUp_user', partition: 0, offset: '3' }
]);


This tells Kafka: “I have successfully processed up to offset 3 in partition 0.”

Important for exactly-once or at-least-once processing guarantees.


| Strategy                 | Meaning                                                  |
| ------------------------ | -------------------------------------------------------- |
| **fromBeginning: true**  | Start reading from **offset 0** (all messages)           |
| **fromBeginning: false** | Start reading from **latest offset** (new messages only) |
| **autoCommit: true**     | Kafka automatically commits offsets periodically         |
| **manual commit**        | You decide when to commit offsets after processing       |



🔹 Analogy

Think of a partition as a book, and offsets as line numbers:

Partition = Book
Message = Line
Offset = Line number


You can start reading from line 0, line 10, or last read line.

If the reader stops, you can resume from the last line number (offset).

✅ Summary

Offset = position of a message in a partition

Tracked per consumer group

Allows replay, resume, and parallel consumption

Can be auto-committed or manually committed
