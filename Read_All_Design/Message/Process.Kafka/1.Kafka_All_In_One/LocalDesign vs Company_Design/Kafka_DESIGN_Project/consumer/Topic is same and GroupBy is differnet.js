If the topic is the same but the consumer groups are different, then each consumer group receives all the messages independently.

Example
Topic: orders
Partitions: 2
Consumer Group A: payment-service
Consumer Group B: analytics-service
Flow
                    Producer
                        │
                        ▼
                  Topic: orders
                        │
        ┌───────────────┴───────────────┐
        ▼                               ▼
   Partition 0                     Partition 1
   Offset 0 → Order A              Offset 0 → Order C
   Offset 1 → Order B              Offset 1 → Order D
        │                               │
        ├──────────────┐      ┌─────────┤
        ▼              ▼      ▼         ▼
 Consumer Group A      │      │    Consumer Group B
(payment-service)      │      │    (analytics-service)
        │              │      │         │
   Consumer A1         │      │    Consumer B1
        │              │      │         │
        └──── Reads all partitions assigned to Group A ───┐
                                                          │
                                                          ▼
                                                 Reads the same messages
                                                 independently
Broker Data




Topic: orders

Partition 0
-------------
Offset 0 → Order A
Offset 1 → Order B

Partition 1
-------------
Offset 0 → Order C
Offset 1 → Order D


The broker stores the messages only once.

::: ------ ::: 


Consumer Group A

Group: payment-service

Reads:
Offset 0 → Order A
Offset 1 → Order B
Offset 0 → Order C
Offset 1 → Order D

Commits its own offsets.


::: ---- ::: 


Consumer Group B

Group: analytics-service

Reads:
Offset 0 → Order A
Offset 1 → Order B
Offset 0 → Order C
Offset 1 → Order D

Commits its own offsets.

Although the messages are the same, Group B has its own offset tracking.


:::::::::::::::::---------------::::::

Offset Storage

Kafka stores offsets per consumer group.

__consumer_offsets

payment-service
----------------
Partition 0 → Offset 1
Partition 1 → Offset 1

analytics-service
-----------------
Partition 0 → Offset 0
Partition 1 → Offset 1

Notice:

payment-service has already processed more messages.
analytics-service is behind on Partition 0.
They do not affect each other.



::::::::::::::::::::::::::::::::::::::::::
Real-world Example

Imagine an e-commerce application:

Producer
   │
   ▼
Topic: orders
   │
   ├──────────────► Group: payment-service
   │                   └── Charge customer's card
   │
   ├──────────────► Group: inventory-service
   │                   └── Reduce stock
   │
   ├──────────────► Group: email-service
   │                   └── Send confirmation email
   │
   └──────────────► Group: analytics-service
                       └── Update sales dashboard

Each service has a different consumer group, so every service receives every order message. This is a common Kafka pattern in microservices.

Key Points
Topic stores messages only once.
Partitions contain the messages and offsets.
Each consumer group maintains its own committed offsets.
Different consumer groups do not share offsets.
Every consumer group can read all messages from the topic independe