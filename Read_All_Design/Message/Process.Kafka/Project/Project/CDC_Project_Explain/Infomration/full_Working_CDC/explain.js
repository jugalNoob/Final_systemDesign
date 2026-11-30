Yes. Kafka + CDC + MongoDB + MySQL is a very good project because it shows how a company can keep multiple databases synchronized.

The easiest way to understand it is with an E-commerce project.

1. What is CDC?

CDC = Change Data Capture.

It means:

"Watch the database. Whenever data changes, create an event."

For example, MySQL has:

users

id    name       email
1     Jugal      jugal@gmail.com

Someone changes:

Jugal → Jugal Sharma

CDC detects:

UPDATE users
SET name = 'Jugal Sharma'
WHERE id = 1

and sends an event to Kafka.

MySQL
  ↓
CDC
  ↓
Kafka

Kafka doesn't normally go inside MySQL and magically detect changes by itself. A CDC tool such as Debezium reads database change logs and publishes those changes to Kafka.

2. MySQL + MongoDB project

Let's build this:

User Synchronization System

You have:

MySQL
  ↓
Users / Orders

MongoDB
  ↓
User profile / analytics / flexible data

Kafka
  ↓
Synchronizes changes

For example:

MySQL
users table
     ↓
   CDC
     ↓
   Kafka
     ↓
 Kafka Consumer
     ↓
 MongoDB

Now when MySQL changes, MongoDB can automatically receive the change.

3. Why would a company use both MySQL and MongoDB?

Because they are good at different things.

MySQL

Good for structured business data:

Users
Orders
Payments
Products
Invoices

Example:

users

id | name | email
1  | Jugal | jugal@gmail.com
MongoDB

Good for flexible/document-style data:

{
  "userId": 1,
  "preferences": {
    "theme": "dark",
    "language": "en"
  },
  "recentSearches": [
    "laptop",
    "phone"
  ]
}

So you might decide:

MySQL = source of truth
MongoDB = read/analytics/profile database
4. Complete architecture

This is the architecture I recommend you build:

                     React
                       ↓
                  Node.js API
                       ↓
                     MySQL
                       ↓
                 MySQL Binlog
                       ↓
                   Debezium
                       ↓
                    Kafka
                       ↓
             ┌─────────┴─────────┐
             ↓                   ↓
       Mongo Consumer       Analytics Consumer
             ↓                   ↓
          MongoDB             Redis

The important flow is:

MySQL
  ↓
Binlog
  ↓
Debezium
  ↓
Kafka
  ↓
Consumer
  ↓
MongoDB
5. What happens when you create a user?

Your Node.js API receives:

POST /users

Body:

{
  "name": "Jugal",
  "email": "jugal@gmail.com"
}

Node.js writes to MySQL:

INSERT INTO users
(name, email)
VALUES
('Jugal', 'jugal@gmail.com');

MySQL stores:

id: 1
name: Jugal
email: jugal@gmail.com

But Node.js does not directly update MongoDB.

Instead:

MySQL
  ↓
Binlog
  ↓
Debezium
  ↓
Kafka

Kafka receives an event representing the database change.

Conceptually:

{
  "operation": "CREATE",
  "table": "users",
  "data": {
    "id": 1,
    "name": "Jugal",
    "email": "jugal@gmail.com"
  }
}

Then:

Kafka
  ↓
MongoDB Consumer
  ↓
MongoDB

MongoDB becomes:

{
  "userId": 1,
  "name": "Jugal",
  "email": "jugal@gmail.com"
}
6. What happens when the user updates?

Suppose:

Jugal

changes to:

Jugal Sharma

Node.js:

UPDATE users
SET name = 'Jugal Sharma'
WHERE id = 1;

Then:

MySQL
   ↓
Binlog
   ↓
Debezium
   ↓
Kafka
   ↓
Mongo Consumer
   ↓
MongoDB

MongoDB automatically becomes:

{
  "userId": 1,
  "name": "Jugal Sharma",
  "email": "jugal@gmail.com"
}

You didn't need to write:

await mysql.update();
await mongo.update();

The CDC pipeline handles the synchronization.

7. What happens when user is deleted?

MySQL:

DELETE FROM users
WHERE id = 1;

CDC detects:

DELETE

Kafka gets an event:

{
  "operation": "DELETE",
  "id": 1
}

Consumer:

Kafka
  ↓
Consumer
  ↓
MongoDB
  ↓
Delete user

So both systems remain synchronized.

8. Where Kafka comes in

Kafka is the middle layer.

             Database Change
                    ↓
                  Kafka
                    ↓
       ┌────────────┼────────────┐
       ↓            ↓            ↓
    MongoDB       Redis       Analytics

This is powerful because tomorrow you might add another service:

                    Kafka
                      │
       ┌──────────────┼───────────────┐
       ↓              ↓               ↓
   MongoDB          Redis       Elasticsearch
       ↓                              ↓
 User Profile                    Search

MySQL doesn't need to know about all these systems.

9. The Kafka topic

Debezium can publish changes into Kafka topics based on the database/table.

Conceptually:

mysql-server.inventory.users

or you can think of it simply as:

users

Events arrive:

CREATE
UPDATE
DELETE

For example:

users
 ├── UserCreated
 ├── UserUpdated
 ├── UserUpdated
 └── UserDeleted
10. Very important: CDC is not Event Sourcing

These two are easy to confuse.

CDC

CDC says:

"Something changed in my database."

Example:

UPDATE users
SET name = 'Jugal Sharma'

CDC captures that database change.

Event Sourcing

Event Sourcing says:

"My business action itself is an event."

Example:

UserRegistered
UserNameChanged
OrderCreated
PaymentCompleted

So:

CDC
↓
Database changes → Kafka

while:

Event Sourcing
↓
Business events → Kafka/Event Store

They can be used together, but they are not the same thing.

11. Add MongoDB CDC too

You can also reverse the architecture.

For example:

MongoDB
   ↓
MongoDB Change Streams / CDC
   ↓
Kafka
   ↓
Consumer
   ↓
MySQL

Then:

MongoDB
   ↕
 Kafka
   ↕
MySQL

But I would NOT recommend starting with bidirectional synchronization.

Why?

You can easily create:

MySQL
  ↓
Kafka
  ↓
MongoDB
  ↓
Kafka
  ↓
MySQL
  ↓
Kafka
  ↓
MongoDB

and create loops or conflicting updates.

For your first project, use:

MySQL = source of truth

MySQL
  ↓
CDC
  ↓
Kafka
  ↓
MongoDB

Much easier.

12. Add Redis

Since you already use Redis, make the project more realistic:

                    MySQL
                      ↓
                   Debezium
                      ↓
                    Kafka
                      ↓
          ┌───────────┼───────────┐
          ↓           ↓           ↓
       MongoDB      Redis      Analytics

For example:

MySQL:
User information

MongoDB:
User profile/document

Redis:
Cached user data

Kafka:
Change events

When user changes their name:

MySQL
 ↓
Debezium
 ↓
Kafka
 ├──→ MongoDB Consumer
 │
 └──→ Redis Consumer

Both update automatically.

13. Add your Outbox Pattern?

This is where you need to understand an important distinction.

If you're using CDC specifically to capture MySQL database changes, you don't necessarily need your application to create a separate Kafka event manually.

You can have:

MySQL
 ↓
Binlog
 ↓
Debezium
 ↓
Kafka

But if you're doing business events + reliable application messaging, your existing Outbox pattern is useful:

Node.js
   ↓
MySQL Transaction
   ├── users
   └── outbox_events
             ↓
          CDC/Debezium
             ↓
           Kafka

This is a very strong architecture.

For example:

BEGIN TRANSACTION

INSERT INTO users ...

INSERT INTO outbox_events
(event_type, payload)
VALUES
('UserCreated', '{...}')

COMMIT

Then Debezium captures the outbox table:

outbox_events
      ↓
   Debezium
      ↓
     Kafka
      ↓
Consumers

This gives you:

Database transaction + reliable event publishing.

14. Your Docker project

You can run the whole thing locally:

Docker Compose

┌───────────────────────────────┐
│                               │
│ Node.js                       │
│                               │
│ MySQL                         │
│                               │
│ MongoDB                       │
│                               │
│ Kafka                         │
│                               │
│ Kafka Connect                 │
│   └── Debezium                 │
│                               │
│ Redis                         │
│                               │
└───────────────────────────────┘

The learning flow should be:

Step 1
MySQL
 ↓
Step 2
Debezium
 ↓
Step 3
Kafka
 ↓
Step 4
Node.js Kafka Consumer
 ↓
Step 5
MongoDB

Then add:

Redis
 ↓
Analytics
 ↓
React Dashboard
15. Best project for you

I would call it:

Real-Time Multi-Database Synchronization System

Features:

Node.js
MySQL
MongoDB
Kafka
Debezium CDC
Redis
Docker
React

Architecture:

                         React
                           ↓
                       Node.js API
                           ↓
                         MySQL
                           ↓
                     MySQL Binlog
                           ↓
                        Debezium
                           ↓
                         Kafka
                           ↓
             ┌─────────────┼──────────────┐
             ↓             ↓              ↓
          MongoDB        Redis        Analytics
             ↓             ↓              ↓
        User Profile      Cache       Dashboard