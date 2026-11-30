What is CDC (Change Data Capture)?

CDC means:

Capture every change happening in a database and send those changes to other systems automatically.

Instead of asking:

Database
   |
Did anything change?
Did anything change?
Did anything change?

CDC watches the database and immediately captures:

INSERT
UPDATE
DELETE

events.

Without CDC

Suppose you have:

PostgreSQL

User creates an order:

INSERT INTO orders VALUES (101, 500);

Now:

Analytics service needs it
Search service needs it
Notification service needs it

Without CDC:

App
 |
 +--> Analytics
 |
 +--> Search
 |
 +--> Notification

Lots of coupling.

With CDC
PostgreSQL
     |
     v
CDC Tool
     |
     v
Kafka
     |
     +--> Analytics
     +--> Search
     +--> Notification

Database changes become Kafka events.

Popular CDC Tool

Most common:

Debezium

Debezium reads database transaction logs.

Step-by-Step Example
Step 1: User Creates Order
INSERT INTO orders
(id, amount)
VALUES
(101, 500);

Database:

orders

101 | 500
Step 2: Database Writes to WAL

PostgreSQL stores changes in:

WAL

Meaning:

Write Ahead Log

Example:

INSERT Order 101

The WAL is an internal database log.

Step 3: Debezium Reads WAL
PostgreSQL WAL
      |
      v
Debezium

Debezium does not query tables repeatedly.

It reads the database log.

Very efficient.

Step 4: Debezium Creates Event

Debezium converts the change into an event.

{
  "operation": "INSERT",
  "id": 101,
  "amount": 500
}
Step 5: Send to Kafka
Debezium
    |
    v
Kafka Topic

Topic:

orders-events

Message:

{
  "operation": "INSERT",
  "id": 101,
  "amount": 500
}
Step 6: Consumers Use It
Kafka
 |
 +--> Analytics Service
 |
 +--> Search Service
 |
 +--> Notification Service

Each service receives the event.

Update Example

User changes order amount.

UPDATE orders
SET amount = 700
WHERE id = 101;

Debezium captures:

{
  "operation": "UPDATE",
  "before": {
    "amount": 500
  },
  "after": {
    "amount": 700
  }
}

Sent to Kafka.

Delete Example
DELETE FROM orders
WHERE id = 101;

Debezium sends:

{
  "operation": "DELETE",
  "id": 101
}
Why Companies Use CDC
Search Index Sync
PostgreSQL
     |
     v
CDC
     |
     v
Kafka
     |
     v
Elasticsearch

Search stays updated automatically.

Analytics
PostgreSQL
     |
     v
CDC
     |
     v
Kafka
     |
     v
Data Warehouse

Analytics receives every change.

Cache Sync
PostgreSQL
     |
     v
CDC
     |
     v
Kafka
     |
     v
Redis

Cache stays updated.

Why CDC Is Better Than Polling

Bad:

Every 5 seconds:

SELECT * FROM orders

Problems:

Extra database load
Delayed updates
Wasted queries

Good:

Order Changed
      |
Immediately Event Generated

Real-time.

Real Company Flow

Instagram-like example:

User Creates Post
       |
       v
PostgreSQL
       |
       v
Debezium CDC
       |
       v
Kafka
       |
       +--> Feed Service
       +--> Search Service
       +--> Analytics Service
       +--> Recommendation Service

One database change updates many systems.

CDC vs Outbox Pattern

You already studied Outbox.

CDC
Database
    |
Debezium
    |
Kafka

Database changes automatically become events.

Outbox
App
 |
 +--> Business Table
 |
 +--> Outbox Table

Then:

Outbox Table
      |
      v
Kafka

Application writes the event.

Interview Answer

CDC (Change Data Capture) is a technique that captures INSERT, UPDATE, and DELETE operations from a database and publishes them as events. Tools such as Debezium read database transaction logs (like PostgreSQL WAL) and send changes to Kafka. CDC is commonly used for search indexing, analytics pipelines, cache synchronization, and event-driven architectures without continuously polling the database.