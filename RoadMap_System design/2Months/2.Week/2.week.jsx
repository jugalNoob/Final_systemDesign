Week 2 — Databases

This is one of the most important weeks.

Day 8 — SQL Database

Study:
- Tables
- Rows
- Columns
- Primary key
- Foreign key
- Index
- Transactions

Examples:

- MySQL
- PostgreSQL
Architecture:

Application
   ↓
SQL Database
   ↓
Users Table

Orders Table

Payments Table

Understand when SQL is useful:

- Banking
- Payments
- Orders
- Structured relational data



Day 9 — NoSQL

Study major categories:
Key-value

Redis

user_101 → user_data


Document
MongoDB
{
  "user": 101,
  "name": "Ayush",
  "city": "Noida"
}

Wide-column

Cassandra

Graph
Neo4j
Understand:


SQL vs NoSQL
Do not memorize that NoSQL is always faster.
Understand trade-offs.


Day 10 — Indexin

Without index:

1 million rows
↓
scan all rows

With index:

Index
 ↓
specific records

Learn:

- B-tree
- Hash index
- Composite index
- Clustered/non-clustered idea

Understand downside:

More indexes means:

faster reads

but

slower writes

+ more storage

Day 11 — ACID Transactions

Learn:

Atomicity

Either entire transaction happens or none.

Consistency

Database remains valid.

Isolation

Concurrent transactions shouldn't corrupt each other.

Durability

Committed data survives failures.

Classic example:


₹1,000 transfer:
A account -1000
B account +1000

Dono operations together hone chahiye.


Day 12 — Database Replication

Suppose single DB:

Application
 ↓
DB

DB crash → entire system down.

Therefore:
            Primary DB
              ↓
     ┌────────┴────────┐
 Replica 1        Replica 2

Learn:

- Primary
- Replica
- Read replica
- Replication lag
- Failover

Common design:

Writes → Primary

Reads → Replicas

Day 13 — Database Sharding

Suppose 1 billion users.

One database may not handle all.

Split data:

Users 1–10M → DB1

Users 10M–20M → DB2

Users 20M–30M → DB3

This is sharding.

Learn:
- Horizontal partitioning

- Shard key

- Hash-based sharding

- Range-based sharding

- Hot shard problem

Important concept:

Choosing shard key incorrectly
 can destroy scalability.


Day 14 — Database Review Exercise

Design database for:

Food delivery platform

Entities:

Users

Restaurants

MenuItems

Orders

Payments

DeliveryPartners


Think:

Which database?

Where SQL?

Where Redis?

Where search engine?