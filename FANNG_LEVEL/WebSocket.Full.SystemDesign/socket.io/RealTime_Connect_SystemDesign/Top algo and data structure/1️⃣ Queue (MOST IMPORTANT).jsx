1️⃣ Queue (MOST IMPORTANT)
Used In
Kafka
RabbitMQ
BullMQ
Notification systems
Retry systems
WebSocket buffering
Architecture
Producer
   |
   v

+---------+
| Queue   |
+---------+
   |
   v

Consumer
Real Problem

Suppose:

1M messages arrive instantly

Database cannot handle directly.

Solution

Queue stores temporarily.

Traffic Spike
    |
    v

Queue absorbs load
Real Example

WhatsApp messages.

User sends msg
     |
     v

Kafka Queue
     |
     v

Consumers process slowly


Queue Algorithms

| Algorithm      | Use               |
| -------------- | ----------------- |
| FIFO           | Message ordering  |
| Priority Queue | VIP processing    |
| Delay Queue    | Retry later       |
| Circular Queue | Streaming buffers |
