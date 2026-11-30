01-Fundamentals
Basic Questions
What is Kafka?
Why do companies use Kafka?
What problem does Kafka solve?
What is an event in Kafka?
What is a distributed system?
What is an async system?
What is event-driven architecture?
Difference between queue and streaming?
Why is Kafka fast?
Where is Kafka used in real life?




1️⃣ What is Kafka?

Apache Kafka is:

A distributed event streaming 
platform used to send, 
store, and process real-time data.

Simple meaning:

Applications send messages/events to Kafka
Other services read those messages

Kafka works like a high-speed data pipeline.

2️⃣ Why Do Companies Use Kafka?

Companies use Kafka because it provides:

✔ high speed
✔ scalability
✔ reliability
✔ real-time processing
✔ fault tolerance

Kafka helps systems handle millions of events.

3️⃣ What Problem Does Kafka Solve?

Kafka solves problems like:

✔ slow communication between services
✔ handling huge traffic
✔ real-time data processing
✔ system scalability
✔ reliable event delivery

Without Kafka:

Services become tightly connected
System becomes slower


4️⃣ What is an Event in Kafka?

Event means:

A piece of information/data that something happened.

Examples:

User logged in
Order created
Payment completed
Email sent

Kafka stores these events.

5️⃣ What is a Distributed System?

Distributed system means:

Multiple servers/services working together.

Example:

Server1
Server2
Server3

All cooperate to handle large traffic.

Benefits:

✔ scalability
✔ fault tolerance
✔ high availability



6️⃣ What is an Async System?

Async system means:

Services do not wait for each other.

Example:

Order Service sends event
Continues working immediately

Another service processes event later.

Benefits:

✔ faster systems
✔ better performance
✔ non-blocking communication


7️⃣ What is Event-Driven Architecture?

Event-driven architecture means:

Services communicate using events.

Example:

Order Created Event
       ↓
Payment Service
Notification Service
Analytics Service

One event triggers multiple services.

8️⃣ Difference Between Queue and Streaming
Queue	Streaming
Message usually removed after reading	Messages kept for retention
One-time processing	Replay possible
Traditional job processing	Real-time event streaming
Queue Example
Worker processes job
Job removed
Streaming Example

Kafka keeps events for replay.

Read again later if needed


9️⃣ Why is Kafka Fast?

Kafka is fast because it uses:

✔ partitions
✔ batching
✔ sequential disk writes
✔ zero-copy transfer
✔ parallel consumers

Kafka is designed for very high throughput.

🔟 Where is Kafka Used in Real Life?

Kafka is used in:

✔ payment systems
✔ notifications
✔ analytics
✔ logging
✔ IoT
✔ banking
✔ food delivery apps
✔ real-time monitoring

Real companies using Kafka:

Netflix
Uber
LinkedIn
Easy Interview Summary

Kafka is a distributed event streaming platform.
It helps applications communicate using real-time events.
Kafka is fast, scalable, reliable, and widely used in distributed systems and microservices.