1️⃣ Basic Kafka Architecture
                  ┌──────────────┐
                  │   Producer   │
                  └──────┬───────┘
                         │
                         ▼
              ┌────────────────────┐
              │    Kafka Broker    │
              └─────────┬──────────┘
                        │
                        ▼
                 ┌────────────┐
                 │   Topic    │
                 └─────┬──────┘
                       │
          ┌────────────┼────────────┐
          ▼            ▼            ▼
     Partition0   Partition1   Partition2
          │            │            │
          ▼            ▼            ▼
      Consumer1    Consumer2    Consumer3
2️⃣ Producer → Broker → Consumer Flow
 Producer
    │
    │ send message
    ▼
┌───────────┐
│  Broker   │
└─────┬─────┘
      │
      ▼
┌───────────┐
│   Topic   │
└─────┬─────┘
      │
      ▼
┌───────────┐
│ Consumer  │
└───────────┘
3️⃣ Topic and Partitions
Topic: Orders

┌──────────────────────────────┐
│         Partition-0          │
│ Offset0 → Order1             │
│ Offset1 → Order2             │
└──────────────────────────────┘

┌──────────────────────────────┐
│         Partition-1          │
│ Offset0 → Order3             │
│ Offset1 → Order4             │
└──────────────────────────────┘

┌──────────────────────────────┐
│         Partition-2          │
│ Offset0 → Order5             │
│ Offset1 → Order6             │
└──────────────────────────────┘
4️⃣ Consumer Group Architecture
           Consumer Group-A

     ┌──────────┬──────────┬──────────┐
     │          │          │          │
     ▼          ▼          ▼          ▼
 Consumer1  Consumer2  Consumer3  Consumer4

     │          │          │
     ▼          ▼          ▼

 Partition0 Partition1 Partition2
5️⃣ Replication Architecture
                Topic: Payments

            Partition-0 Replication

        ┌─────────────────────┐
        │ Broker1 (Leader)    │
        └─────────┬───────────┘
                  │ replicate
        ┌─────────┴───────────┐
        ▼                     ▼

┌────────────────┐   ┌────────────────┐
│ Broker2        │   │ Broker3        │
│ Follower       │   │ Follower       │
└────────────────┘   └────────────────┘
6️⃣ Leader Election After Crash
Before Crash

Broker1 → Leader ✅
Broker2 → Follower
Broker3 → Follower


Broker1 crashes ❌


After Election

Broker2 → New Leader ✅
Broker3 → Follower
7️⃣ ACK Flow
Producer
    │
    │ send message
    ▼
Leader Broker
    │
    │ replicate
    ▼
Follower Brokers
    │
    │ ACK success
    ▼
Producer receives ACK
8️⃣ Offset Tracking
Partition-0

Offset0 → Login
Offset1 → Payment
Offset2 → Order
Offset3 → Logout


Consumer processed:
Offset0 → Offset2


Committed Offset = 2

Next Start = Offset3
9️⃣ Replay Architecture
Old Messages Stored in Kafka

Offset0
Offset1
Offset2
Offset3
Offset4


Consumer wants replay

Start again from Offset1
🔟 Rebalancing Flow
Before Rebalance

Consumer1 → Partition0
Consumer2 → Partition1


New Consumer Joins


After Rebalance

Consumer1 → Partition0
Consumer2 → Partition1
Consumer3 → Partition2
1️⃣1️⃣ Retry Queue + DLQ
            Main Topic
                 │
                 ▼
             Consumer
                 │
         Processing Failed ❌
                 │
                 ▼
            Retry Queue
                 │
         Retry Again 🔁
                 │
          Failed Again ❌
                 │
                 ▼
       Dead Letter Queue (DLQ)


1️⃣2️⃣ At-Least-Once Delivery
Consumer processes message
        │
        ▼
Crash before offset commit ❌
        │
        ▼
Kafka sends message again
        │
        ▼
Duplicate possible


1️⃣3️⃣ Exactly-Once Delivery
Producer sends message
        │
        ▼
Kafka transaction
        │
        ▼
Consumer processes once
        │
        ▼
Offset committed safely
        │
        ▼
No duplicates ✅


1️⃣4️⃣ High Throughput Kafka Cluster
                 Producers
         ┌─────────┼─────────┐
         ▼         ▼         ▼

      Broker1   Broker2   Broker3
         │         │         │
         ▼         ▼         ▼

    Multiple Partitions Distributed

         ▼         ▼         ▼

      Consumers Consumer Groups


1️⃣5️⃣ Uber/Food Delivery Architecture
      User Places Order
              │
              ▼
       Order Service
              │
              ▼
            Kafka
     ┌────────┼────────┐
     ▼        ▼        ▼

 Payment   Notification Analytics
 Service     Service     Service

     ▼
 Driver Service

 
1️⃣6️⃣ Kafka Microservice Architecture
 ┌──────────────────────────────┐
 │        Microservices         │
 └──────────────────────────────┘

 Auth Service
 Order Service
 Payment Service
 Inventory Service
 Notification Service

            │
            ▼

     ┌───────────────┐
     │     Kafka     │
     └───────────────┘

            │
            ▼

 Analytics / Logs / Monitoring
1️⃣7️⃣ Backpressure Handling
Producer Speed  >>> Consumer Speed

Producer sends fast ⚡
        │
        ▼
Kafka stores messages temporarily
        │
        ▼
Consumers process slowly
        │
        ▼
No data loss ✅
1️⃣8️⃣ Full Kafka Distributed System
               ┌────────────────┐
               │   Producers    │
               └────────┬───────┘
                        │
                        ▼

        ┌──────────────────────────────┐
        │        Kafka Cluster         │
        └──────────────────────────────┘

        Broker1   Broker2   Broker3

            │         │         │
            ▼         ▼         ▼

      Partitions + Replication + ISR

            │
            ▼

     Consumer Groups / Workers

            │
            ▼

 Database / Cache / APIs / Analytics

These ASCII diagrams represent core concepts of Apache Kafka used in real distributed systems and system-design interviews.