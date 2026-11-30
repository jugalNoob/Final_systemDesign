. BASIC SYSTEM DESIGN QUESTIONS
Q1. What is System Design?
Answer: System Design means deciding how different components of an application will work together so that the application is scalable, reliable, fast, and maintainable.
For example, for YouTube we need to decide:
- Where videos are stored
- How users upload videos
- How videos are streamed
- How millions of users are handled
- How recommendations work
- What happens if a server fails
Basic flow:
User
 ↓
Frontend
 ↓
Backend/API
 ↓
Database

Q2. What is scalability?
Scalability means:
If users or traffic increase, can our system handle the increased load?

Suppose:
Today:
10,000 users

Future:
10 million users

If the architecture can expand without completely redesigning everything, the system is scalable.
Q3. Vertical vs Horizontal Scaling?
Vertical Scaling
Increase machine power.
Server

4 CPU
8 GB RAM

↓

32 CPU
128 GB RAM

Easy, but there is a hardware limit.
Horizontal Scaling
Add more machines.
       Load Balancer
       /     |      \
Server 1 Server 2 Server 3

Large-scale distributed systems mostly depend heavily on horizontal scaling.
Q4. What is a Load Balancer?
Suppose you have 3 application servers.
Without load balancer:
Users
 ↓
Server 1

Server 1 may get overloaded.
With load balancer:
                  Users
                    ↓
              Load Balancer
             /      |      \
        Server 1 Server 2 Server 3

Load balancer distributes requests.
Common algorithms:
Round Robin
Least Connections
Weighted Round Robin
IP Hash

Q5. Why do we need multiple servers?
Because one server can:
- become overloaded
- crash
- need maintenance
With multiple servers:
Server 1 ❌

Server 2 ✅
Server 3 ✅

The application can continue working.
This improves:
Availability + Scalability + Fault tolerance
Q6. What is a database?
Database stores application data.
Example:
USER TABLE

user_id
name
email
phone

Application:
User
 ↓
API
 ↓
Database

Q7. SQL vs NoSQL?
SQL
Examples:
PostgreSQL
MySQL
SQL Server

Useful when data has relationships.
Example:
Customer
 ↓
Order
 ↓
Payment

NoSQL
Examples:
MongoDB
Cassandra
DynamoDB

Useful when:
- huge scale
- flexible schema
- distributed data
- massive reads/writes
But the correct answer is never:
NoSQL is better than SQL.

It depends on requirements.
Q8. What is an index?
Suppose DB contains 10 million users.
Without index:
Search Ayush
 ↓
check row 1
check row 2
check row 3
...
check millions of rows

With index:
Index
 ↓
Ayush
 ↓
row location

So reads become faster.
Trade-off:
More indexes
   ↓
Fast reads
but
Slower inserts/updates

Q9. What is caching?
Frequently requested data is stored in faster storage.
Example:
User
 ↓
Backend
 ↓
Redis
 ↓
Database

Backend first checks Redis.
Cache hit
Redis has data
 ↓
Return immediately

Cache miss
Redis doesn't have data
 ↓
DB query
 ↓
Store result in Redis
 ↓
Return result

Q10. Why is Redis fast?
Redis mainly keeps data in memory.
RAM is much faster than reading information repeatedly from traditional disk-based database storage.
Therefore:
Database
10-100 ms

Redis
often sub-ms to few ms

Exact latency depends on infrastructure.
Q11. What is CDN?
CDN stores static content close to users.
Suppose Netflix's main origin is in the US.
Without CDN:
Indian User
   ↓
US Server

Higher latency.
With CDN:
Indian User
   ↓
Nearby CDN
   ↓
Video

Used for:
- images
- videos
- JavaScript
- CSS
- static content
Q12. What is API Gateway?
Suppose system has:
User Service
Order Service
Payment Service
Product Service

Instead of client directly contacting each service:
Client
 ↓
API Gateway
 ├── User Service
 ├── Order Service
 ├── Payment Service
 └── Product Service

Gateway can handle:
- authentication
- routing
- rate limiting
- logging
- request validation
Q13. What is a message queue?
Suppose order completes and you want to send an email.
Bad design:
Order API
 ↓
Email API
 ↓
wait
 ↓
Order complete

If Email Service is down, the order workflow may suffer.
Better:
Order Service
      ↓
   Queue
      ↓
Email Worker

Order Service doesn't have to wait for email processing.
Q14. What is Kafka?
Kafka is a distributed event-streaming platform.
Example:
User purchased product
        ↓
      Kafka
    /   |    \
Email Fraud Analytics

One event can be consumed by multiple systems.
Important concepts:
Producer
Topic
Partition
Broker
Consumer
Consumer Group
Offset

2. INTERMEDIATE SYSTEM DESIGN QUESTIONS
Q15. What is database replication?
Keep copies of a database.
                 Primary DB
                 /        \
          Replica 1     Replica 2

Common pattern:
Writes
 ↓
Primary

Reads
 ↓
Replicas

Benefits:
- increased read capacity
- availability
- disaster recovery support
Problem:
Replication lag
Replica might temporarily contain older data.
Q16. What is sharding?
When one DB becomes too large, split the data.
Example:
Users 1-1M
 ↓
DB 1

Users 1M-2M
 ↓
DB 2

Users 2M-3M
 ↓
DB 3

Each DB is called a shard.
Q17. What is a shard key?
The field used to decide which shard contains data.
Example:
user_id % 4

Could produce:
User 101 → DB1
User 102 → DB2
User 103 → DB3
User 104 → DB0

Choosing the wrong shard key can cause a hot shard.
Q18. What is a hot shard?
Suppose you shard by country.
India → DB1
USA → DB2
Japan → DB3

If 70% of users are from India:
DB1 🔥🔥🔥
DB2 normal
DB3 normal

DB1 becomes a hot shard.
Better distribution may require hashing or a different partition strategy.
Q19. What is database partitioning?
Partitioning means splitting a large dataset into smaller pieces.
Main types:
Horizontal partition

Rows split

Example:
2024 data
2025 data
2026 data

and:
Vertical partition

Columns split

Example:
User basic information

separate from

User profile/preferences

Q20. What is CAP theorem?
In a distributed system, during a network partition you can't simultaneously guarantee both:
C → Consistency
A → Availability

while also tolerating:
P → Partition tolerance

Because network partitions must be handled in real distributed systems, the practical trade-off under partition is generally between consistency and availability.
Q21. Strong consistency vs eventual consistency?
Strong consistency:
Update profile
 ↓
Immediately every reader sees new value

Eventual consistency:
Update
 ↓
Replica 1 updated
Replica 2 shortly later
Replica 3 shortly later

For example:
Bank balance often requires stronger consistency.
Social-media like count can often tolerate eventual consistency.
Q22. What is stateless architecture?
Bad design:
User session stored
inside Server 1

Then:
Request 1 → Server 1

Request 2 → Server 3

Server 3 may not know the session.
Better:
Servers
 ↓
Shared Redis / token-based auth

Application servers stay stateless.
That makes horizontal scaling easier.
Q23. What is rate limiting?
Prevent excessive requests.
Example:
Maximum:
100 API calls/minute/user

After limit:
HTTP 429
Too Many Requests

Algorithms:
Token Bucket
Leaky Bucket
Fixed Window
Sliding Window

Q24. What is idempotency?
Suppose user clicks payment twice.
Without protection:
Request 1
₹500 deducted

Request 2
₹500 deducted again

With idempotency:
idempotency_key = ABC123

Server detects repeated request.
Request 1 → Process
Request 2 → Return existing result

No duplicate charge.
Q25. What is synchronous communication?
Service waits for another service.
Order Service
      ↓
Payment Service
      ↓
waits
      ↓
response

Good when immediate result is necessary.
Q26. What is asynchronous communication?
Service does not wait for downstream work.
Order Service
     ↓
Kafka
     ↓
Email Service

Useful for:
- notification
- analytics
- background jobs
- logging
- video processing
Q27. What are WebSockets?
Normal HTTP:
Client
 ↓ request
Server
 ↓ response
Client

WebSocket:
Client ↔ Server

Persistent bidirectional connection.
Used in:
WhatsApp
Chat
Multiplayer games
Live trading

Q28. Polling vs WebSocket?
Polling:
Client → Any update?
Server → No

5 sec later

Client → Any update?

Wastes requests.
WebSocket:
Client ↔ Server

Server can push information as it arrives.
Q29. What is a retry?
If service temporarily fails:
Request
 ↓
Failure
 ↓
Retry

But blindly retrying is dangerous.
Use:
Exponential backoff

1 sec
2 sec
4 sec
8 sec

Usually add jitter too.
Q30. What is Circuit Breaker?
Suppose Payment Service has failed.
Without circuit breaker:
Request
Request
Request
Request
Request
 ↓
Payment Service ❌

Can worsen the outage.
Circuit breaker:
Failures detected
 ↓
Circuit OPEN
 ↓
Stop requests temporarily

Later:
Half Open
 ↓
Test request
 ↓
Success
 ↓
Closed

3. ADVANCED SYSTEM DESIGN QUESTIONS
Q31. What is consistent hashing?
Suppose you have cache servers:
Cache A
Cache B
Cache C

Simple hash:
hash(key) % number_of_servers

If another server is added, many keys may move.
Consistent hashing reduces how much data must be redistributed when servers are added or removed.
Used in distributed caches and distributed storage designs.
Q32. What is distributed locking?
Suppose two servers update the same resource.
Server A
      \
       → Same inventory
      /
Server B

If only one item remains, both shouldn't sell it simultaneously.
Distributed lock:
Acquire lock
 ↓
Update inventory
 ↓
Release lock

Technologies may include carefully designed Redis-based locks, ZooKeeper, etcd, database locks, depending on requirements.
Q33. What is optimistic locking?
Instead of locking first:
Read record
version = 5

When updating:
UPDATE
WHERE version = 5

If another transaction has already updated it to 6:
Update fails

Then retry or inform user.
Useful when conflicts are relatively rare.
Q34. What is pessimistic locking?
Lock data before modifying it.
Transaction A
 ↓
Lock row

Transaction B
 ↓
Wait

Safer under high conflict but can reduce throughput and introduce deadlock risks.
Q35. What is database connection pooling?
Creating a DB connection for every request is expensive.
Instead:
Application
    ↓
Connection Pool
 ┌──┬──┬──┬──┐
 C1 C2 C3 C4
 └──┴──┴──┴──┘
    ↓
Database

Connections are reused.
Q36. What is cache invalidation?
Suppose DB says:
Price = ₹1,500

Cache says:
Price = ₹1,200

Cache contains stale data.
Need strategy:
Update DB
 ↓
Delete/update cache

Common strategies:
- TTL
- cache-aside
- write-through
- event-based invalidation
Q37. What is cache stampede?
Suppose one extremely popular cache key expires.
Cache expired

Then:
100,000 requests
      ↓
Database

DB may crash.
Solutions can include:
- locking/single flight
- stale-while-revalidate
- TTL jitter
- pre-warming popular data
Q38. What is Event-Driven Architecture?
Components communicate using events.
Order Created
      ↓
     Kafka
 /      |       \
Payment Email Inventory

Services don't need direct tight coupling.
Q39. What is CQRS?
CQRS:
Command Query Responsibility Segregation
Separate:
Writes
 ↓
Command Model

Reads
 ↓
Query Model

Useful when read and write requirements differ significantly.
Example:
Write DB
 ↓
Events
 ↓
Read-optimized DB

Q40. What is Event Sourcing?
Instead of only storing current state:
Balance = ₹5,000

Store events:
+₹10,000 credited
-₹2,000 payment
-₹3,000 withdrawal

Current state is derived from events.
Useful where audit/history is very important, but it adds complexity.
Q41. What is Saga Pattern?
Suppose microservice transaction:
Order
 ↓
Payment
 ↓
Inventory
 ↓
Delivery

There is no simple single ACID transaction across all independent services.
Saga coordinates multiple local transactions.
If something fails:
Order created
Payment done
Inventory failed

Compensation may do:
Refund payment
Cancel order

Q42. What is a Dead Letter Queue?
Suppose a consumer keeps failing to process a message.
Instead of retrying forever:
Main Queue
 ↓
Retry
 ↓
Retry
 ↓
Failure
 ↓
Dead Letter Queue

Then failed messages can be inspected or reprocessed.
Q43. At-least-once vs at-most-once delivery?
At-most-once
Message sent once

Might be lost.
No duplicate delivery guarantee.
At-least-once
Message will be retried.
Message 101
Message 101

Possible duplicates.
Therefore consumer should often be idempotent.
Q44. What is leader election?
In a distributed cluster, sometimes one node needs to coordinate work.
Node A
Node B
Node C

System elects:
Node B = Leader

If Node B fails:
New election
 ↓
Node C = Leader

Used in many distributed systems.
Q45. What is split brain?
Network partition causes two nodes/groups to believe they are both leaders.
Cluster A
Leader A

Network broken

Cluster B
Leader B

Both may accept conflicting writes.
Consensus/quorum mechanisms help prevent this.
4. MOST IMPORTANT INTERVIEW FLOW
For almost every system design problem, use this flow:
                SYSTEM DESIGN QUESTION
                         ↓
                  1. REQUIREMENTS
                         ↓
          ┌──────────────┴──────────────┐
          ↓                             ↓
 Functional Requirements      Non-Functional Requirements
          ↓                             ↓
                         Scale
                           ↓
                 2. ESTIMATION
                           ↓
                Users / QPS / Storage
                           ↓
                     3. APIs
                           ↓
                  4. DATA MODEL
                           ↓
              5. HIGH LEVEL DESIGN
                           ↓
                      Client
                        ↓
                  Load Balancer
                        ↓
                    Services
                        ↓
                ┌───────┴────────┐
                ↓                ↓
              Cache              DB
                ↓                ↓
              Queue          Replicas
                ↓
             Workers
                           ↓
                 6. DEEP DIVES
                           ↓
              Cache / DB / Queue
                           ↓
                  7. BOTTLENECKS
                           ↓
            8. FAILURE HANDLING
                           ↓
                   9. TRADE-OFFS

Memorize the flow, not the exact architecture.
5. FULL SYSTEM DESIGN EXAMPLE — DESIGN WHATSAPP
Interview question:
Design WhatsApp.

Step 1: Requirements
Functional:
Send message
Receive message
One-to-one chat
Group chat
Online/offline messages
Delivered/read receipt

Non-functional:
Low latency
High availability
Reliable message delivery
Message ordering
Massive scale

Step 2: Basic Architecture
                 Mobile Client
                      ↓
               Load Balancer
                      ↓
              WebSocket Gateway
                      ↓
               Messaging Service
                /            \
               ↓              ↓
            Kafka          Message DB
               ↓
         Delivery Workers
               ↓
          Receiver Gateway
               ↓
             User

Step 3: User is online
Ayush
  ↓
Message
  ↓
WebSocket Server
  ↓
Messaging Service
  ↓
Kafka
  ↓
Receiver WebSocket
  ↓
Friend

Step 4: User is offline
Ayush
 ↓
Message Service
 ↓
Message DB
 ↓
Receiver offline
 ↓
Push Notification
 ↓
Receiver comes online
 ↓
Fetch pending messages

Step 5: Message status
Sent
 ↓
Server received
 ↓
Delivered
 ↓
Receiver device received
 ↓
Read
 ↓
Receiver opened message

6. DESIGN YOUTUBE
Requirements:
Upload video
Watch video
Search video
Like
Comment
Subscribe

Flow:
                    USER
                      ↓
                 API Gateway
                /           \
               ↓             ↓
        Upload Service   Video Service
               ↓             ↓
         Object Storage   Metadata DB
               ↓
           Kafka / Queue
               ↓
       Video Processing
        /      |       \
      360p    720p    1080p
        \      |       /
               ↓
             CDN
               ↓
             Users

Why object storage?
Because large video files should normally not be stored directly inside a relational database.
Database keeps metadata:
video_id
title
owner
upload_time
storage_location

7. DESIGN INSTAGRAM
                       User
                        ↓
                   API Gateway
             ┌──────────┼─────────┐
             ↓          ↓         ↓
        User Service Post Service Feed Service
                       ↓         ↓
                 Object Store   Redis
                       ↓         ↓
                      CDN     Feed DB

Upload photo:
User
 ↓
Upload Service
 ↓
Object Storage
 ↓
CDN

Post metadata:
Post ID
User ID
Image URL
Caption
Timestamp

stored separately in database.
8. INSTAGRAM FEED FLOW
User A follows:
B
C
D

Fan-out on write
When B posts:
B creates post
     ↓
Feed Service
     ↓
Find followers
     ↓
Add post to each follower feed

Good for normal users.
Problem:
Celebrity with:
100M followers

One post means huge fan-out.
Fan-out on read
When Ayush opens Instagram:
Get followed users
 ↓
Get latest posts
 ↓
Merge
 ↓
Rank
 ↓
Return feed

Less write work but more expensive reads.
Large platforms can use hybrid approaches.
9. DESIGN UBER
                  ┌─────────────┐
                  │ Customer App│
                  └──────┬──────┘
                         │
                    API Gateway
                         │
                 ┌───────┴─────────┐
                 ↓                 ↓
            Trip Service      Location Service
                 ↓                 ↑
          Matching Service    Driver App
                 ↓
            Driver found
                 ↓
            Trip created
                 ↓
            Payment Service
                 ↓
         Notification Service

Important challenge:
Find nearest driver.

Driver sends location continuously:
Driver
 ↓
latitude + longitude
 ↓
Location Service
 ↓
Geo-index

Then:
Customer request
 ↓
Search nearby region
 ↓
Candidate drivers
 ↓
Ranking
 ↓
Best driver

10. DESIGN URL SHORTENER
Request:
https://very-long-url.com/abcd

Output:
short.ly/X7aP9

Architecture:
             User
              ↓
         Load Balancer
              ↓
          URL Service
          /         \
         ↓           ↓
      Redis       Database

Creation:
Long URL
 ↓
Generate unique ID
 ↓
Convert ID to short code
 ↓
Store mapping

Example:
X7aP9
    ↓
https://google.com/very-long-url

Redirect:
short.ly/X7aP9
 ↓
Redis
 ↓
Long URL
 ↓
HTTP redirect

11. DESIGN NOTIFICATION SYSTEM
Application
     ↓
Notification Service
     ↓
Kafka
 ┌────┼─────┐
 ↓    ↓     ↓
SMS Email Push

Workers:
Email Worker
SMS Worker
Push Worker

Important considerations:
Retries
Rate limiting
User preferences
Priority
Dead Letter Queue
Delivery status

12. DESIGN E-COMMERCE ORDER SYSTEM
                       Customer
                          ↓
                     API Gateway
                          ↓
                     Order Service
                     /     |      \
                    ↓      ↓       ↓
              Inventory Payment Notification
                  Service Service   Service
                    ↓       ↓          ↓
                   DB    Gateway      Kafka

Order flow:
Create Order
 ↓
Reserve Inventory
 ↓
Process Payment
 ↓
Payment Success
 ↓
Confirm Order
 ↓
Notification

If payment fails:
Payment failed
 ↓
Release inventory
 ↓
Cancel order

13. INVENTORY INTERVIEW QUESTION
Suppose:
1 iPhone available

Two users order simultaneously.
Bad:
User A reads stock = 1

User B reads stock = 1

A purchases
B purchases

Overselling ❌

Possible solutions include:
Database atomic update

Optimistic locking

Pessimistic locking

Inventory reservation

Distributed coordination

One approach:
UPDATE inventory
SET stock = stock - 1
WHERE product_id = 101
AND stock > 0;

Only a successful update gets inventory.
14. DESIGN PAYMENT SYSTEM
Customer
   ↓
API Gateway
   ↓
Payment Service
   ↓
Create Payment Record
   ↓
Payment Gateway
   ↓
Bank
   ↓
Gateway Callback/Webhook
   ↓
Payment Service
   ↓
Ledger / DB
   ↓
Order Service

Key concepts interviewer expects:
Idempotency
Retries
Transactions
Webhook
Ledger
Reconciliation
Fraud detection
Audit logs

15. ADVANCED PAYMENT FLOW
Client
 ↓
POST /payments

Idempotency-Key: xyz123
 ↓
Payment Service
 ↓
Check idempotency store
 ↓
Already exists?
 ├── YES → return previous response
 ↓ NO
Create pending payment
 ↓
Call payment gateway
 ↓
Gateway processes payment
 ↓
Webhook received
 ↓
Verify webhook
 ↓
Update payment
 ↓
Publish PaymentSucceeded event
 ↓
Kafka
 ├── Order service
 ├── Notification service
 └── Analytics

16. DESIGN NETFLIX
                      Video Owner
                          ↓
                    Upload Service
                          ↓
                   Object Storage
                          ↓
                     Queue/Kafka
                          ↓
                  Transcoding Service
             ┌────────────┼────────────┐
             ↓            ↓            ↓
           480p          720p         4K
             └────────────┼────────────┘
                          ↓
                         CDN
                          ↓
                       Viewer

17. DESIGN SEARCH AUTOCOMPLETE
User types:
"sys"

Output:
system design
system architecture
system design interview

Architecture:
User
 ↓
Autocomplete API
 ↓
Redis Cache
 ↓
Suggestion Service
 ↓
Trie / Search Index

Ranking may consider:
Search frequency
Recency
Location
User preferences
Trending terms

18. INTERVIEWER FOLLOW-UP QUESTIONS
After you make an architecture, interviewer may ask:
What happens if Redis goes down?

Answer:
Application should fall back to DB.

But DB load rises sharply.
Therefore consider:
Redis cluster
Replication
Failover
Rate limiting

What happens if database goes down?

Possible strategy:
Primary DB ❌
 ↓
Promote replica
 ↓
New primary

What if Kafka consumer crashes?

Consumer dies
 ↓
Consumer group detects failure
 ↓
Partition reassigned
 ↓
Processing continues

Exact behavior depends on Kafka configuration and consumer offset handling.
What if same Kafka message arrives twice?

Consumer should ideally be idempotent.
event_id = ABC101

Before processing:
Already processed?

YES → ignore

NO → process

19. ADVANCED INTERVIEW THINKING
Suppose interviewer asks:
Design Instagram.

Weak candidate:
Use Redis
Use Kafka
Use Cassandra
Use CDN

Strong candidate:
The feed is read-heavy, so I would cache frequently accessed feeds. Images are large immutable objects, so I'd place them in object storage behind a CDN. Metadata can live separately. For timeline generation, I'd consider fan-out-on-write for normal users and a hybrid strategy for celebrity accounts because precomputing feeds for hundreds of millions of followers becomes expensive.

That is what System Design interviews test.
Not technology names.
They test:
WHY?

20. YOUR SYSTEM DESIGN THINKING FORMULA
Whenever you see any problem, mentally ask:
                    REQUIREMENTS
                         ↓
                     USERS?
                         ↓
                     TRAFFIC?
                         ↓
                 READ vs WRITE?
                         ↓
                     STORAGE?
                         ↓
                CONSISTENCY NEED?
                         ↓
                DATABASE CHOICE
                         ↓
                       CACHE
                         ↓
                      QUEUE?
                         ↓
                     CDN?
                         ↓
                 REPLICATION?
                         ↓
                   SHARDING?
                         ↓
              FAILURE SCENARIOS?
                         ↓
                   TRADE-OFFS

21. QUESTIONS YOU SHOULD PRACTICE IN ORDER
Beginner
1. Design URL Shortener
2. Design Pastebin
3. Design Rate Limiter
4. Design Notification Service
5. Design File Upload Service

Intermediate
6. Design Instagram
7. Design Twitter/X
8. Design WhatsApp
9. Design YouTube
10. Design Netflix
11. Design Google Drive
12. Design Search Autocomplete

Advanced
13. Design Uber
14. Design Amazon
15. Design Payment System
16. Design Ticket Booking
17. Design Google Maps
18. Design Distributed Cache
19. Design Kafka-like System
20. Design Analytics Platform

For your Data Analyst → Data Science/Data Engineering direction, after these I would specifically add:
21. Design Data Warehouse

22. Design Real-Time Analytics System

23. Design Clickstream Pipeline

24. Design Recommendation Pipeline

25. Design Log Processing System

26. Design ETL Platform

27. Design ML Feature Store

28. Design Fraud Detection Pipeline

These will be especially useful because they connect your existing SQL/Power BI/data knowledge with proper backend and distributed-system design. 
Final target
At the end of two months, if I ask:
Design a system handling 10 million users that receives events in real time, stores them, processes them and shows analytics dashboards.

You should automatically be able to think:
                        USERS
                          ↓
                     API Gateway
                          ↓
                    Event Service
                          ↓
                         Kafka
                 ┌────────┼────────┐
                 ↓        ↓        ↓
             Stream    Raw Data   Monitoring
            Processor   Storage
                 ↓
          Aggregation Layer
                 ↓
        Analytical Database
                 ↓
              Cache
                 ↓
            Analytics API
                 ↓
             Dashboard

Then you should be able to explain why Kafka is there, why raw and aggregated storage are separate, where caching helps, how partitions scale throughput, what happens when a consumer fails, how duplicate events are handled, and whether the dashboard needs strong or eventual consistency.
That level means you're no longer just memorizing System Design—you've started thinking in systems.