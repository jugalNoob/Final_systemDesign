Week 2 — Distributed Systems
Day 8: Message Queues

Very important.

Learn:

Queue
Producer
Consumer
Broker
Retry
Dead Letter Queue
Acknowledgement
Consumer groups

Architecture:

API
 ↓
Queue
 ↓
Worker
 ↓
Database

Then:

             ┌→ Worker 1
Producer → Kafka
             ├→ Worker 2
             └→ Worker 3

You already know Kafka/BullMQ, so focus on why they are used.