Log Segments are an internal Kafka storage concept. They are very important because Kafka cannot keep all messages in one huge file.

First Understand Partition Storage

Suppose you have:

Topic: Orders

Partition 0

Messages:

Offset 0
Offset 1
Offset 2
...
Offset 10,000,000

If Kafka stored everything in one file:

orders-0.log

the file could become hundreds of GBs or TBs.

That would be difficult to manage.

Kafka Solution: Log Segments

Kafka splits a partition into multiple smaller files called segments.

Instead of:

Partition 0

orders-0.log

Kafka creates:

Partition 0

00000000000000000000.log
00000000000000010000.log
00000000000000020000.log
00000000000000030000.log

Each file is a segment.

Example

Suppose Kafka creates a new segment every 10,000 messages.

Segment 1

Offset 0
Offset 1
...
Offset 9999
Segment 2

Offset 10000
Offset 10001
...
Offset 19999
Segment 3

Offset 20000
Offset 20001
...
Offset 29999


::::::::::::::::::::::::::::::::::---:::


Why Segments Are Needed


1. Easy Deletion (Retention)

Suppose retention is:

Keep data for 7 days

Old segment:

Segment 1

Kafka simply deletes the whole file:

Delete Segment 1 ✅

Instead of deleting millions of individual messages.

2. Faster Storage Management

Instead of:

1 file = 500 GB

Kafka uses:

500 files = 1 GB each

Much easier to manage.

3. Faster Recovery

After broker restart:

Broker Crash

Kafka can load segment files quickly.

Segment Files

For each segment Kafka stores:

00000000000000000000.log
00000000000000000000.index
00000000000000000000.timeindex
.log

Actual messages

Offset 0 -> Order A
Offset 1 -> Order B
.index

Helps Kafka quickly find offsets.

Offset 5000
    |
    v
Jump directly to file position
.timeindex

Find messages by timestamp.


::::::::::::::::::::::::::::::::::::::::::

How Offset Uses Segments


How Offset Uses Segments

Suppose consumer requests:

Offset 25000

Kafka checks:

Segment 1: 0-9999 ❌

Segment 2: 10000-19999 ❌

Segment 3: 20000-29999 ✅

Then reads from Segment 3.

This is much faster than scanning the whole partition.

Real Folder Structure

Inside a broker:

orders-0/

00000000000000000000.log
00000000000000000000.index

00000000000000010000.log
00000000000000010000.index

00000000000000020000.log
00000000000000020000.index

Each pair is a segment.

Easy Real-Life Example

Imagine a library.

Bad:

1 book
100,000 pages

Hard to manage.

Better:

Book 1 = Pages 1-1000
Book 2 = Pages 1001-2000
Book 3 = Pages 2001-3000

Kafka segments are like splitting one giant book into many smaller books.



Interview Answer

A log segment is a physical file that stores a portion of a Kafka partition's messages. Kafka splits partitions into multiple segment files instead of one huge file. Segments make retention, deletion, indexing, recovery, and storage management efficient. Each segment contains message data and index files that help Kafka quickly locate offsets.