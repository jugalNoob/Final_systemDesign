Yes — if you only have one application and one database, you usually do NOT need CDC or a second MongoDB.

CDC becomes useful when you have a reason to copy or react to database changes in other systems.

Simple example

Without CDC:

React
  ↓
Node.js
  ↓
MySQL

You insert:

INSERT INTO users ...

That's completely normal. MySQL stores the user. Done.

You don't need MongoDB.

So why add MongoDB?

Imagine your company becomes bigger.

You decide:

MySQL = main business database
MongoDB = fast/flexible read data
Redis = cache
Elasticsearch = search
Analytics service = dashboards

Now you have:

                    MySQL
                  (main data)
                      ↓
                    CDC
                      ↓
                    Kafka
             ┌────────┼────────┐
             ↓        ↓        ↓
          MongoDB   Redis   Analytics

When MySQL changes:

User created
     ↓
MySQL
     ↓
CDC
     ↓
Kafka
     ↓
MongoDB

MongoDB gets a copy/read model of the data.

Real reason: different databases have different jobs

For example:

MySQL

Good for:

Users
Orders
Payments
Invoices
Transactions

You need strong relationships and transactions.

MongoDB

Could be used for:

User profile document
Product document
API read model
Flexible data
Elasticsearch

Could be used for:

Product search
Full-text search
Redis

Could be used for:

Cache
Session
Leaderboard
Real-time counters

So you're not adding MongoDB because MySQL is bad.

You're adding it because another service has a different requirement.

Think about Amazon-like website

Suppose MySQL contains:

orders
----------------
id | user | amount
1  | 101  | 5000
2  | 102  | 2000

Your analytics system wants:

total orders
total sales
sales per hour
sales per user

You could query MySQL every second.

But that's not always a good design at large scale.

Instead:

MySQL
  ↓
CDC
  ↓
Kafka
  ↓
Analytics Consumer
  ↓
Analytics DB

Now your analytics system receives changes as they happen.

Another important reason: many systems need the same change

Suppose:

New order created

You want:

MongoDB → update read model
Redis → invalidate cache
Email service → send email
Analytics → update dashboard
Search → update index

Instead of your Node.js API doing:

Node.js
 ├── MySQL
 ├── MongoDB
 ├── Redis
 ├── Email
 ├── Analytics
 └── Search

you can do:

Node.js
   ↓
MySQL
   ↓
CDC
   ↓
Kafka
   ├──→ MongoDB
   ├──→ Redis
   ├──→ Email
   ├──→ Analytics
   └──→ Search

This is where Kafka + CDC becomes powerful.

For your learning project

I recommend you understand these two levels:

Level 1 — Normal application
React
 ↓
Node.js
 ↓
MySQL

Learn CRUD first.

Level 2 — Distributed system
React
 ↓
Node.js
 ↓
MySQL
 ↓
Binlog
 ↓
Debezium CDC
 ↓
Kafka
 ├──→ MongoDB
 ├──→ Redis
 └──→ Analytics

Here you're learning why CDC exists, not just adding technology for no reason.

The key idea

Don't think:

"I have MySQL, so I need MongoDB."

Think:

"MySQL is my source of truth. Something else needs to know when MySQL changes, so I use CDC to capture those changes and Kafka to distribute them."