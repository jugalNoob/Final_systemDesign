Here is the complete Kafka architecture from Producer → Topic → Broker → Partition → Offset → Consumer.

                        CLIENT
                           │
                           ▼
                     ┌──────────┐
                     │ Producer │
                     └──────────┘
                           │
          Send Message (JSON/Event)
                           │
                           ▼
                 ┌──────────────────┐
                 │   Kafka Broker   │
                 └──────────────────┘
                           │
                  Topic: user-signup
                           │
      ┌────────────────────┴────────────────────┐
      │                                         │
      ▼                                         ▼
 ┌──────────────┐                        ┌──────────────┐
 │ Partition 0  │                        │ Partition 1  │
 └──────────────┘                        └──────────────┘
 Offset 0 → User A                       Offset 0 → User D
 Offset 1 → User B                       Offset 1 → User E
 Offset 2 → User C                       Offset 2 → User F
      │                                         │
      └────────────────────┬────────────────────┘
                           │
                           ▼
                  Consumer Group
                           │
          ┌────────────────┴────────────────┐
          │                                 │
          ▼                                 ▼
    Consumer 1                        Consumer 2
 (Reads Partition 0)            (Reads Partition 1)
          │                                 │
          ▼                                 ▼
   Process Message                  Process Message
          │                                 │
          ├── Save MongoDB                  ├── Send Email
          ├── Update Redis                 ├── Notification
          ├── Analytics                    ├── AI Worker
          │                                 │
          ▼                                 ▼
     Commit Offset                     Commit Offset

        __consumer_offsets
        ──────────────────
        Consumer 1:
        Partition 0 → Offset 2

        Consumer 2:
        Partition 1 → Offset 2
Step-by-step Flow
1. Producer
Creates a message.
Sends it to a Topic.
Producer
   │
   ▼
Topic: user-signup
2. Broker

The Kafka Broker receives the message.

Stores it in the topic.
Chooses the partition (or uses the partition sent by the producer).
Writes the message to disk.
3. Partition

A topic is divided into one or more partitions.

Example:

Topic: user-signup

Partition 0
-------------
Offset 0 → User A
Offset 1 → User B
Offset 2 → User C

Partition 1
-------------
Offset 0 → User D
Offset 1 → User E
Offset 2 → User F

Each partition has its own offsets starting from 0.

4. Offset

The Broker assigns offsets when it stores messages.

Partition 0

Offset 0
Offset 1
Offset 2
Offset 3

Offsets are unique within a partition, not across the entire topic.

5. Consumer

The consumer reads messages in offset order.

Read Offset 0
↓
Process
↓
Commit Offset 0

Read Offset 1
↓
Process
↓
Commit Offset 1
6. Committed Offset

After processing successfully, the consumer commits its progress.

__consumer_offsets

Consumer Group:
backend-workers

Partition 0 → Offset 2
Partition 1 → Offset 1

If the consumer crashes, Kafka resumes from the last committed offset.

Complete Kafka Flow
Client
   │
   ▼
Producer
   │
   ▼
Kafka Broker
   │
   ▼
Topic
   │
   ├── Partition 0
   │      ├── Offset 0
   │      ├── Offset 1
   │      └── Offset 2
   │
   ├── Partition 1
   │      ├── Offset 0
   │      ├── Offset 1
   │      └── Offset 2
   │
   ▼
Consumer Group
   │
   ├── Consumer 1 → Partition 0
   └── Consumer 2 → Partition 1
   │
   ▼
Process Message
   │
   ├── MongoDB
   ├── Redis
   ├── Email
   ├── Notification
   └── AI Worker
   │
   ▼
Commit Offset (__consumer_offsets)

This is the complete end-to-end flow used in production Kafka systems.