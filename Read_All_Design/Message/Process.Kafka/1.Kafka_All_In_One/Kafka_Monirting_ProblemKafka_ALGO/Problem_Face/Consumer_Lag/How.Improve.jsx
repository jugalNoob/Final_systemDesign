Startup-Level Kafka Monitoring Metrics
consumer_lag
processed_messages_total
failed_messages_total
messages_per_second
consumer_rebalance_count
partition_skew
retry_count
dead_letter_queue_count

If you can explain:

Consumer Lag
Batch Processing
Consumer Groups
Partition Skew
Retry
Dead Letter Queue (DLQ)
Monitoring Metrics

then you already have strong Kafka knowledge for many backend and startup interviews.





These are common Kafka interview and production topics.

1. Consumer Lag

Consumer lag means:

Messages Produced > Messages Consumed

Example:

Latest Offset = 10000

Consumer Offset = 8000

Lag:

10000 - 8000 = 2000 messages

Consumer is behind by 2000 messages.

How to Reduce Consumer Lag
A. Add More Consumers

Before:

3 Partitions

Consumer 1

After:

3 Partitions

Consumer 1
Consumer 2
Consumer 3

More consumers process more messages in parallel.

B. Batch Processing

Bad:

for(const msg of messages){
   await saveToDB(msg);
}

1000 database calls.

Better:

await User.insertMany(messages);

1 database call.

Result:

Higher Throughput
Less Lag
C. Optimize Database

Slow database:

Kafka → Consumer → Database

If DB takes:

1 second/message

Lag increases.

Solutions:

Indexing
Bulk inserts
Connection pooling
Redis cache
D. Monitoring

Track:

Consumer Lag
Throughput
Errors
CPU
Memory

Tools:

Prometheus
Grafana
Confluent Control Center
2. Count Processed Messages

Useful metric:

processed_messages_total

Example:

Processed = 100000

Node.js:

processedCount++;
3. Count Failed Messages

Useful metric:

failed_messages_total

Example:

try{
   await processMessage(msg);
   processedCount++;
}
catch(err){
   failedCount++;
}

Dashboard:

Processed = 100000
Failed = 50
4. Partition Skew

Very important interview topic.

Partition skew means:

One partition gets most messages.

Example:

Partition 0 = 9000 messages

Partition 1 = 500 messages

Partition 2 = 500 messages

This is skew.

Why Partition Skew Happens

Bad key selection.

Example:

key = "gmail.com"

All messages:

user1@gmail.com
user2@gmail.com
user3@gmail.com

Hash may send most traffic to one partition.

Effect of Partition Skew
Partition 0 = overloaded

Consumer 1 = overloaded

Consumer 2 = idle

Consumer 3 = idle

Result:

High Consumer Lag
Poor Throughput
Fix Partition Skew
Better Key

Bad:

country

Good:

userId
email
orderId

Higher cardinality = better distribution.

Increase Partitions
3 Partitions
     ↓
12 Partitions

Traffic spreads more evenly.

Monitor Partition Distribution

Check:

Messages per partition
Consumer lag per partition

If one partition has 90% traffic:

Partition Skew Detected
Startup-Level Kafka Monitoring Metrics
consumer_lag
processed_messages_total
failed_messages_total
messages_per_second
consumer_rebalance_count
partition_skew
retry_count
dead_letter_queue_count

If you can explain:

Consumer Lag
Batch Processing
Consumer Groups
Partition Skew
Retry
Dead Letter Queue (DLQ)
Monitoring Metrics

then you already have strong Kafka knowledge for many backend and startup interviews.