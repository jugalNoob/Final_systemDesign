                Client
                   │
                   ▼
              Producer
                   │
          Send Message
                   │
                   ▼
        ┌──────────────────┐
        │   Kafka Broker   │
        └──────────────────┘
                   │
         Topic: signup-user
                   │
      ┌───────────────────────────────┐
      │ Offset 0 → User A             │
      │ Offset 1 → User B             │
      │ Offset 2 → User C             │
      │ Offset 3 → User D             │
      └───────────────────────────────┘
                   │
         Consumer reads messages
                   │
                   ▼
        ┌──────────────────┐
        │    Consumer      │
        └──────────────────┘
                   │
      Process Message
                   │
      ├── Save MongoDB
      ├── Send Email
      ├── Notification
      └── AI Worker

Consumer Offset (Committed)
Current Offset = 2
Next Message = Offset 3

:::::::::::::::::::::::::::::::::::::::::::::::::::::::::


Client
   │
   ▼
Producer
   │
   │ Send message
   ▼
Kafka Broker
   │
   ├── Select Partition (Partition 0, 1, ...)
   │
   ├── Store message in the partition
   │
   ├── Assign Offset
   │      Offset 0
   │      Offset 1
   │      Offset 2
   │
   ▼
Consumer
   │
   ├── Read message from Offset 0
   ├── Process message
   ├── Commit Offset 0
   │
   ├── Read message from Offset 1
   ├── Process message
   └── Commit Offset 1


   Example
Producer sends:

{ name: "Jugal" }

Kafka Broker stores it:

Topic: users

Partition 0

Offset 0 -> { name: "Jugal" }
Offset 1 -> { name: "Amit" }
Offset 2 -> { name: "Rahul" }

Consumer reads:

Read Offset 0 ✅
Process message ✅
Commit Offset 0 ✅

Read Offset 1 ✅
Process message ✅
Commit Offset 1 ✅
Important
✅ Producer → sends the message.
✅ Broker → chooses the partition (if needed), stores the message, and assigns the offset.
✅ Consumer → reads the message from the partition and commits the offset after successful processing.

The offset is created by the Kafka broker, while the consumer offset (reading progress) is updated by the consumer after processing the message.