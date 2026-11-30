In Apache Kafka, a Kafka transaction means:

Multiple Kafka operations succeed together or fail together.

Very similar to database transactions.

Simple Meaning

Without transaction:

Message1 saved ✅
Message2 failed ❌

System becomes inconsistent.

With transaction:

Either ALL messages succeed
OR ALL fail

Safe processing.

Why Kafka Transactions Exist

Kafka transactions help achieve:

✔ exactly-once processing
✔ no duplicate processing
✔ no partial writes
✔ safe offset commits
Main Concept

Kafka transaction combines:

1. Produce messages
2. Commit consumer offsets

inside ONE atomic operation.

Very Important Offset Meaning

Normally consumer flow:

Read message
Process message
Commit offset

Problem:

Message processed
Crash before offset commit ❌

Kafka sends same message again.

Duplicate processing happens.

Kafka Transaction Solves This

Kafka transaction does:

✔ produce result
✔ commit offset

TOGETHER.

If crash occurs:

Both rollback together
Easy Transaction Flow
Consumer reads message
        │
        ▼
Start Transaction
        │
        ▼
Process message
        │
        ▼
Send new Kafka event
        │
        ▼
Commit consumer offset
        │
        ▼
Commit Transaction

Now:

✔ message processed once
✔ offset safely stored
✔ no duplicates
ASCII Design
         Kafka Topic-A
                │
                ▼
            Consumer
                │
                ▼
      ┌──────────────────┐
      │ START TRANSACTION│
      └──────────────────┘
                │
        Process Message
                │
                ▼
      Send to Topic-B
                │
                ▼
       Commit Offset
                │
                ▼
      ┌──────────────────┐
      │ COMMIT TXN       │
      └──────────────────┘
Real Example

Suppose:

Order Created Event

Consumer processes payment.

Flow:

Read order event
Charge payment
Send payment-success event
Commit offset

If server crashes before offset commit:

Duplicate payment possible ❌

Kafka transaction prevents this.

KafkaJS Example

Using KafkaJS:

const transaction = await producer.transaction();

try {

  await transaction.send({
    topic: "payment-success",
    messages: [
      { value: "payment completed" }
    ]
  });

  await transaction.sendOffsets({
    consumerGroupId: "payment-group",
    topics: [{
      topic: "orders",
      partitions: [{
        partition: 0,
        offset: "101"
      }]
    }]
  });

  await transaction.commit();

} catch (err) {

  await transaction.abort();

}
Meaning of sendOffsets

Very important.

This line:

transaction.sendOffsets()

means:

Commit consumer offset INSIDE transaction.

So Kafka guarantees:

Either:
✔ event produced
✔ offset committed

OR

❌ nothing saved
Why Offset Is Important in Transactions

Offset represents:

consumer progress

Without transactional offset:

process succeeds
offset fails
duplicate happens

Transactional offsets solve this issue.

Real Use Cases

Kafka transactions are useful for:

✔ banking
✔ payments
✔ wallet systems
✔ inventory systems
✔ stock trading

Where duplicates are dangerous.

Easy Interview Answer

Kafka transaction ensures multiple Kafka operations succeed or fail together.
It combines producing messages and committing consumer offsets atomically to achieve exactly-once processing and prevent duplicates.