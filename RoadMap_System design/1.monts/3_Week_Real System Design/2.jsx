Notification System

Day 16 — Notification System

Design:

Application
    ↓
Notification API
    ↓
Queue
 ┌──┼─────┐
 ↓  ↓     ↓
Email SMS Push

Include:

BullMQ/Kafka
Retry
DLQ
Worker
Rate limiting

This is especially useful for your backend profile.