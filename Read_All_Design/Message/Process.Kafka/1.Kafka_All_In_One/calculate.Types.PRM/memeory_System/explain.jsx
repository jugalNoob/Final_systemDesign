Great question. Understanding Kafka memory management helps explain why Kafka is so fast even though data is stored on disk.

Step 1: Producer Creates Message
Node.js API
    |
    v
Producer

Example:

{
  "orderId": 101,
  "amount": 500
}

The message first enters the producer's memory buffer.

Producer Buffer (RAM)

Purpose:

Collect messages
Batch messages
Reduce network calls
Step 2: Producer Batch Buffer

Instead of sending one message at a time:

Message 1
Message 2
Message 3
Message 4

Producer stores them in RAM.

Producer RAM Buffer

[Msg1, Msg2, Msg3, Msg4]

Then sends one batch.

Benefit:

Less Network Calls
Higher Throughput
Step 3: Broker Receives Data
Producer
    |
    v
Kafka Broker

Broker receives the batch into memory.

Network Buffer (RAM)

Kafka briefly keeps incoming data in memory before writing.

Step 4: Write to Disk

Kafka appends data to a log file.

Partition-0.log

Offset 0
Offset 1
Offset 2

Stored on SSD/HDD.

Important:

Kafka = Disk First
Redis = RAM First
Step 5: Linux Page Cache (Most Important)

When Kafka writes:

Kafka
   |
 Page Cache (RAM)
   |
 Disk

The operating system caches recently written data.

Example:

RAM

Offset 0
Offset 1
Offset 2

Also stored:

SSD

Offset 0
Offset 1
Offset 2
Why Page Cache Helps

Consumer asks:

Give me Offset 2

Instead of reading SSD:

Consumer
    |
    v
RAM Page Cache

Read from memory.

This is much faster.

Step 6: Consumer Fetches Batch

Consumer does not fetch one message.

Bad:

Offset 1
Offset 2
Offset 3

Three requests.

Good:

Offsets 1-1000

One request.

Consumer receives batch into RAM.

Consumer Memory

[1..1000]
Step 7: Consumer Processes
RAM
  |
  v
MongoDB
Redis
PostgreSQL

Messages are processed from memory.

Step 8: Offset Stored

Consumer commits:

Processed until Offset 1000

Kafka stores this metadata.

__consumer_offsets

This is tiny compared to message data.

Memory Areas Inside Kafka
1. Producer Buffer
2. Broker Network Buffer
3. Linux Page Cache
4. Consumer Fetch Buffer
5. Metadata Cache
6. Consumer Offset Storage
Real Example

Suppose:

100,000 messages

Flow:

Producer Buffer (RAM)
         |
         v
Broker Buffer (RAM)
         |
         v
Page Cache (RAM)
         |
         v
SSD Storage
         |
         v
Consumer Buffer (RAM)
         |
         v
Database
Why Kafka Is Fast

Many beginners think:

Disk = Slow

But Kafka uses:

Sequential Writes
Offset 0
Offset 1
Offset 2
Offset 3

No random updates.

Very fast.

Page Cache

Frequently accessed data stays in RAM.

RAM → Fast Reads
Batching
1000 messages
     ↓
1 network call

Less overhead.

Interview Answer

Kafka uses memory in several places: producer buffers, broker network buffers, operating-system page cache, and consumer fetch buffers. Messages are first buffered in RAM, then written sequentially to disk. The OS keeps recently used data in page cache, allowing many reads to be served directly from memory. Kafka's performance comes from batching, sequential disk I/O, and heavy use of page cache rather than storing all data in RAM like Redis.