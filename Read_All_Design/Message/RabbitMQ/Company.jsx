| Company           | Typical Kafka role                                             |
| ----------------- | -------------------------------------------------------------- |
| **LinkedIn**      | Activity streams, metrics, event/data infrastructure           |
| **Uber**          | Real-time events, pub/sub, streaming analytics, data pipelines |
| **Netflix**       | Event processing and real-time data infrastructure             |
| **Pinterest**     | Event/log collection and data pipelines                        |
| **Spotify**       | Log/event delivery                                             |
| **Walmart**       | Real-time transaction/fraud-related event streaming            |
| **PayPal**        | Event/data infrastructure                                      |
| **Goldman Sachs** | Event/data systems                                             |




Apache Kafka's own documentation lists organizations including LinkedIn, Yahoo, Twitter, Netflix, Square, Spotify, Pinterest, Uber, Goldman Sachs, PayPal and Box. LinkedIn and Uber have also published detailed descriptions of their large-scale Kafka deployments.

RabbitMQ

RabbitMQ is also widely used in enterprise systems, particularly where message routing, task distribution, acknowledgements and reliable service-to-service messaging are important. RabbitMQ describes itself as a widely used open-source AMQP message broker, with AMQP being used in critical messaging infrastructure across large organizations.

The important thing for you is not memorizing a list of companies. Learn the use case:

                    COMPANY
                       |
          +------------+------------+
          |                         |
       KAFKA                     RABBITMQ
          |                         |
          ↓                         ↓
   Event Streaming            Message Broker
   Huge event volume          Task/message routing
   Analytics                  Microservices
   Data pipelines             Worker systems
   Event history              ACK / retry
   Multiple consumers         Routing
Example: Uber

Uber is a very good example for understanding Kafka. Uber says Kafka is a cornerstone of its technology stack and uses it for rider/driver event data, streaming analytics, database changelogs, and data-lake ingestion.

So imagine:

Driver GPS event
      ↓
    Kafka
      ↓
 ┌────┼─────────┐
 ↓    ↓         ↓
ETA  Pricing  Analytics

That's a Kafka-type problem.

For RabbitMQ, imagine:

Order Service
      ↓
   Exchange
      ↓
 ┌────┼─────────┐
 ↓    ↓         ↓
Email Payment Inventory
Queue  Queue     Queue
 ↓      ↓         ↓
Worker Worker   Worker

That's a RabbitMQ-type problem.

For your career

Since you're learning Node.js + Redis + BullMQ + Kafka + RabbitMQ, you're building a strong backend messaging skill set.

I would prioritize them like this:

Node.js
   ↓
Redis
   ↓
BullMQ
   ↓
Kafka
   ↓
RabbitMQ
   ↓
System Design

You already know Kafka and BullMQ, so learning RabbitMQ now is useful because you can clearly understand the architectural difference rather than treating all three as just “queues.”

Interview sentence to remember:

Kafka is primarily an event-streaming platform; RabbitMQ is primarily a message broker focused on routing and reliable message delivery; BullMQ is a Redis-backed job queue.