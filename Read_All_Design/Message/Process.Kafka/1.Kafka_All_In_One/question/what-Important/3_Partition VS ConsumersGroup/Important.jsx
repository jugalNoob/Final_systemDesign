Yes. Assuming 1 consumer in the consumer group, think of it like one worker.

Topic

Partition-0  → User1
Partition-1  → User2
Partition-2  → User3

Consumer Group
   |
Consumer1

There is only one worker (Consumer1).

It processes messages like this:

Step 1
Process User1 ✅

↓

Step 2
Process User2 ✅

↓

Step 3
Process User3 ✅

There are not three workers.

Even though there are 3 partitions, only one consumer is available to process them.

Real-life example

Imagine 3 queues at a bank.

Queue 1
Queue 2
Queue 3

But there is only one cashier.

The cashier does:

Customer from Queue1 ✔

↓

Customer from Queue2 ✔

↓

Customer from Queue3 ✔

Now imagine there are 3 cashiers.

Cashier1 → Queue1

Cashier2 → Queue2

Cashier3 → Queue3

Now all three customers can be served at the same time.

Simple rule to remember
3 Partitions + 1 Consumer → One consumer processes the messages one after another.
3 Partitions + 3 Consumers (same group) → Three consumers process messages in parallel (one partition each).

So your understanding is correct:

With 3 partitions and only 1 consumer, the consumer processes one message, finishes it, then processes the next, then the next. There is no automatic parallel processing because there is only one consumer doing the work.