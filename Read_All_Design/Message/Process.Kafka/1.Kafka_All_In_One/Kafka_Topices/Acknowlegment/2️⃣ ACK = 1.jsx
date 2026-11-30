ACK = 1 in Apache Kafka

acks=1 means:

Producer waits only for the Leader Broker 


confirmation.

Easy Flow


Producer
    │
    │ send message
    ▼
Leader Broker
    │
    │ save message in partition
    ▼
ACK sent back to Producer ✅

Now producer thinks:

Message saved successfully


::: ----  ::: 


Important Meaning

Producer waits for:

ONLY leader broker

Producer does NOT wait for:

follower replicas

to copy data.

ASCII Architecture
               Partition-0

        ┌──────────────────┐
        │ Leader Broker    │
        └────────┬─────────┘
                 │
        ACK ✅ sent to producer
                 │
        ┌────────┴─────────┐
        ▼                  ▼

 ┌─────────────┐    ┌─────────────┐
 │ Follower    │    │ Follower    │
 │ Replica     │    │ Replica     │
 └─────────────┘    └─────────────┘


 
Why Can Data Still Be Lost?

Example:

Leader saved message ✅
Producer got ACK ✅

BUT:

Followers did NOT copy yet

Now:

Leader crashes ❌

before replication.

Result:

Message lost

because followers never received data.

Easy Crash Example
Producer → Leader
Leader saves message
Leader sends ACK ✅

Immediately leader crashes ❌

Followers missing latest message

Data lost
Why Is acks=1 Popular?

Because it gives:

✔ good speed
✔ acceptable safety
✔ lower latency
✔ decent reliability

Better than:

acks=0

Faster than:

acks=all
Real Use Cases

Very commonly used for:

✔ notifications
✔ user activity
✔ logs
✔ analytics
✔ ecommerce events
✔ microservices

Where:

small risk acceptable
Compare With ACK=0
ACK = 0
Producer does not wait
Very fast
Very risky
ACK = 1
Producer waits for leader
Safer
Still fast
Compare With ACK=ALL
ACK = ALL
Wait for all ISR replicas
Highest safety
Slower