Week 4 — Distributed Systems Core

This week separates beginners from strong candidates.


Day 22 — CAP Theorem

Learn:
C = Consistency
A = Availability
P = Partition tolerance

During network partition:

Choose primarily between:

Consistency
or
Availability

Example:

Bank system may prefer consistency.

Social media likes count can tolerate 
temporary inconsistency.


Day 23 — Strong vs Eventual Consistency
Strong:
Write
↓
Every reader immediately gets latest value

Eventual:
Write
↓
Replicas update gradually

Examples:
Bank balance → strong consistency desirable.
Instagram like count → eventual consistency acceptable.


Day 24 — Message Queues

Very important.

Without queue:

Order Service
 ↓
Email Service

If email service down,
 order flow may be affected.

With queue:

Order Service

 ↓
Kafka / RabbitMQ
 ↓
Email Worker

Queue decouples services.

Learn:
- Producer
- Consumer
- Topic
- Partition
- Consumer group
- Offset


Day 25 — Kafka Basics
Since tum data side me ho, Kafka
 definitely strong karo.

Architecture:


Producer
 ↓
Kafka Topic
 ↓
Partitions
 ↓
Consumers

Example:

User events
 ↓
Kafka
 ↓
Analytics
Fraud system
Recommendation
Data warehouse


Learn:
- Topics
- Partitions
- Brokers
- Offset
- Consumer groups
- Ordering



Day 26 — Synchronous vs Asynchronous
Synchronous:
Service A
↓
waits
↓
Service B

Asynchronous:
Service A
↓
Queue
↓
continues processing

Understand when to choose each.


Day 27 — Idempotency
Suppose payment API called twice.
Bad:
₹1000 charged twice

Use:
idempotency_key

Then same request repeated:
same response
no duplicate payment

Extremely important for payments.


Day 28 — Month 1 Project

Design:

WhatsApp Messaging System


Requirements:

- Send message

- Receive message

- Online/offline users

- Group chat

- Message history

- Delivered/read status

Architecture:

Mobile App
   ↓
WebSocket Gateway
   ↓
Messaging Service
   ↓
Kafka
   ↓
Message Store

Think about:

- WebSockets

- message ordering

- offline messages

- push notifications

- group fan-out

- database design