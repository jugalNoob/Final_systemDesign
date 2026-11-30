# At-Most-Once Metrics System

Using:

* Redis
* Kafka Producer (`acks=0`)
* Multiple Kafka Consumers
* Click/Event Counter System

---

# Goal

Build a very fast metric/click tracking system.

Example:

* page views
* ad clicks
* button clicks
* analytics events
* impressions

In this design:

```text
✔ speed is more important
✔ some data loss is acceptable
✔ duplicates should not happen
```

This is called:

# At-Most-Once Delivery

Meaning:

```text
Message delivered maximum one time.
Possible message loss.
No retry.
```

---

# Full Architecture

```text
                User Click
                     │
                     ▼
             ┌──────────────┐
             │  Node.js API │
             └──────┬───────┘
                    │
         Store Fast Counter in Redis
                    │
                    ▼
            ┌────────────────┐
            │     Redis      │
            └────────────────┘
                    │
                    │ send event
                    ▼
            ┌────────────────┐
            │ Kafka Producer │
            │    acks = 0    │
            └──────┬─────────┘
                   │
                   ▼
        ┌─────────────────────────┐
        │      Kafka Topic        │
        │    click-metrics        │
        └─────────────────────────┘
                   │
     ┌─────────────┼─────────────┐
     ▼             ▼             ▼
Consumer1     Consumer2     Consumer3
     │             │             │
     ▼             ▼             ▼
 Analytics      Dashboard      Logs
 Database        Service      Service
```

---

# Step-by-Step Flow

## Step 1 — User Click

```text
User clicks button
```

Example:

```text
Like Button
Ad Click
Video Play
```

---

## Step 2 — Store in Redis

Node.js API stores counter quickly in Redis.

Example:

```js
await redis.incr("video:100:views")
```

Redis is very fast because:

```text
✔ in-memory
✔ low latency
✔ high throughput
```

---

# Redis Counter Example

```text
video:100:views = 105001
```

---

## Step 3 — Send Event to Kafka

Producer sends click event.

Example:

```js
await producer.send({
  topic: "click-metrics",
  acks: 0,
  messages: [
    {
      value: JSON.stringify({
        videoId: 100,
        event: "view"
      })
    }
  ]
})
```

---

# Why `acks=0`?

Producer does NOT wait for Kafka confirmation.

Flow:

```text
Producer → Kafka
Producer leaves immediately
```

Benefits:

```text
✔ very fast
✔ low latency
✔ high throughput
```

Problem:

```text
❌ broker crash may lose messages
```

But for analytics/click systems:

```text
Small data loss acceptable
```

---

# Why This Is At-Most-Once?

Because:

```text
✔ no retries
✔ no duplicate processing
✔ message processed maximum one time
```

Possible issue:

```text
Message may disappear during failure
```

---

# Kafka Topic Design

```text
Topic: click-metrics
Partitions: 6
Replication Factor: 2
```

Example:

```text
Partition0
Partition1
Partition2
Partition3
Partition4
Partition5
```

Multiple partitions improve scaling.

---

# Multi Consumer Architecture

```text
               Consumer Group

        ┌────────┬────────┬────────┐
        ▼        ▼        ▼
   Consumer1 Consumer2 Consumer3

        │        │        │
        ▼        ▼        ▼
    P0,P1     P2,P3     P4,P5
```

Benefits:

```text
✔ parallel processing
✔ faster analytics
✔ scalable system
```

---

# Consumer Example Work

Consumer services may:

```text
✔ update analytics DB
✔ build dashboard
✔ generate reports
✔ store logs
✔ send monitoring metrics
```

---

# Real-World Use Cases

Good for:

```text
✔ page view counters
✔ ad clicks
✔ impressions
✔ analytics
✔ monitoring metrics
✔ log collection
```

Not good for:

```text
❌ banking
❌ payments
❌ wallet systems
❌ orders
```

Because data loss is dangerous there.

---

# Failure Example

```text
Producer sends message
Broker crashes immediately ❌
Message lost
```

Since:

```text
acks=0
```

Producer never knows failure happened.

This is expected in at-most-once systems.

---

# Advantages

```text
✔ extremely fast
✔ low latency
✔ simple architecture
✔ very high throughput
✔ no duplicate messages
```

---

# Disadvantages

```text
❌ possible message loss
❌ less reliable
❌ no retry safety
```

---

# Interview Explanation

> We built a high-throughput click metrics system using Redis and Kafka.
>
> User clicks are first counted in Redis for ultra-fast updates.
> Then events are sent to Kafka using `acks=0` for maximum speed.
> Multiple Kafka consumers process analytics events in parallel.
>
> This is an at-most-once architecture because messages may be lost during broker failure, but duplicate processing is avoided.

---

# Easy ASCII Design

```text
 User Click
      │
      ▼
 Node.js API
      │
      ├────────────► Redis Counter
      │                 │
      │                 ▼
      │          views = 500001
      │
      ▼
 Kafka Producer (acks=0)
      │
      ▼
  Kafka Topic
      │
 ┌────┼────┐
 ▼    ▼    ▼
C1   C2   C3
 │    │    │
 ▼    ▼    ▼
DB Dashboard Logs
```
