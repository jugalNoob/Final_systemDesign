Week 7 — Famous System Design Problems
Now actual interview-level designs.
Day 43 — URL Shortener
Deep version.
Components:
Client
 ↓
Load Balancer
 ↓
URL Service
 ↓
Redis
 ↓
Database

Discuss:
- short ID generation
- collision handling
- expiration
- analytics
- caching
Day 44 — Twitter / X
Requirements:
- Tweet
- Follow
- Timeline
- Like
- Retweet
Main concept:
Fan-out on write
User posts:
Tweet
 ↓
Followers' feeds precomputed

vs
Fan-out on read
Feed generated when user opens app.
Understand celebrity problem.
Day 45 — YouTube
Architecture:
Upload
 ↓
Object Storage
 ↓
Video Processing
 ↓
Multiple Resolutions
 ↓
CDN

Learn:
- video chunks
- transcoding
- metadata DB
- CDN
- object storage
Day 46 — Google Drive / Dropbox
Important concepts:
- File chunking
- Object storage
- Metadata DB
- File synchronization
- Versioning
- Deduplication
Flow:
Client
 ↓
Upload Service
 ↓
Chunk Service
 ↓
Object Storage

Day 47 — Search Autocomplete
User types:
"sys"

Suggestions:
system design
system architecture
system design interview

Study:
- Trie
- caching
- ranking
- frequency
- distributed autocomplete
Day 48 — Notification System
Architecture:
Application
 ↓
Notification Service
 ↓
Queue
 ↓
Workers
 ↓
Email / SMS / Push

Learn:
- retry
- priority
- user preferences
- throttling
- delivery status
Day 49 — Design Food Delivery App
Combine everything:
Customer
Restaurant
Delivery Partner
Payment
Location
Notification
Order Tracking

Try designing without watching a solution first.
Week 8 — Interview Preparation
This is where everything gets combined.
Day 50 — System Design Interview Framework
Whenever interviewer says:
Design YouTube.

Follow this exact sequence.
Step 1 — Clarify requirements
Ask:
How many users?
What features?
Read-heavy or write-heavy?
Real-time required?

Step 2 — Functional requirements
Example:
Upload
Watch
Search
Like

Step 3 — Non-functional requirements
High availability
Low latency
Scalability
Durability

Step 4 — Estimate traffic
Example:
100M users
10M active/day
500M requests/day

Step 5 — Define APIs
Example:
POST /videos
GET /videos/{id}
GET /feed

Step 6 — Database design
Example:
Users

Videos

Comments

Likes

Step 7 — Draw High-Level Architecture
Users
  ↓
Load Balancer
  ↓
API Gateway
  ↓
Services
  ↓
Cache
  ↓
Database
  ↓
Object Storage

Step 8 — Identify bottlenecks
Ask yourself:
What happens at 10x traffic?

Then add:
- Load balancing
- caching
- replicas
- sharding
- queues
- CDN
Step 9 — Discuss trade-offs
Strong candidates say:
I am choosing X instead of Y because...

Example:
I would use eventual consistency for like counts because slightly stale counts are acceptable and this improves availability.

That's much better than:
Use Cassandra.

Day 51 — Design Instagram
45-minute mock interview.
Cover:
Upload photo
Feed
Follow
Likes
Comments
CDN
Cache
Database

Day 52 — Design WhatsApp
Focus:
- WebSockets
- message storage
- delivery
- groups
- offline users
- push notifications
Day 53 — Design Netflix
Focus:
Video storage
CDN
Streaming
Recommendation
Metadata

Day 54 — Design Uber
Focus:
Geo indexing
Location
Driver matching
WebSockets
Kafka
Payments

Day 55 — Design Amazon
Focus:
Products
Search
Cart
Inventory
Orders
Payments

Important:
Inventory consistency.
Suppose only:
1 iPhone remaining

and two users buy simultaneously.
How will you handle it?
Day 56 — Final Revision
By now you should be able to explain these confidently:
- HTTP
- DNS
- TCP
- REST
- Load balancer
- API Gateway
- SQL
- NoSQL
- Indexing
- Replication
- Sharding
- Cache
- Redis
- CDN
- Kafka
- Message queue
- Microservices
- CAP theorem
- consistency
- availability
- fault tolerance
- retries
- circuit breaker
- WebSockets
- rate limiting
- idempotency
- object storage
- monitoring
Daily Routine
Do not spend 2 hours just watching videos.
Use this format:
20 min → Previous topic revision

40 min → New concept

30 min → Draw architecture yourself

20 min → Interview questions

10 min → Notes

Total:
~2 hours
Most Important Rule
Whenever you study any technology, ask these 5 questions:
1. What problem does it solve?

2. How does it work?

3. Where should I use it?

4. What are its limitations?

5. What alternative could I use?

Example:
Don't learn:
Redis is an in-memory database.

Learn:
Redis keeps data primarily in memory, so reads are extremely fast. I can use it to reduce repeated database queries, but because cache data can become stale, I need an expiration/invalidation strategy.

That is System Design thinking.
Architecture You Should Eventually Understand
By the end of two months, this diagram should make complete sense:
                         ┌─────────────┐
                         │    Users    │
                         └──────┬──────┘
                                │
                                ▼
                         ┌─────────────┐
                         │     DNS     │
                         └──────┬──────┘
                                │
                                ▼
                         ┌─────────────┐
                         │     CDN     │
                         └──────┬──────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │  Load Balancer  │
                       └────────┬────────┘
                                │
                                ▼
                         ┌─────────────┐
                         │ API Gateway │
                         └──────┬──────┘
                                │
              ┌─────────────────┼──────────────────┐
              ▼                 ▼                  ▼
       ┌────────────┐    ┌────────────┐    ┌────────────┐
       │User Service│    │Order Service│    │Pay Service │
       └──────┬─────┘    └──────┬─────┘    └──────┬─────┘
              │                 │                  │
              └─────────────────┼──────────────────┘
                                │
             ┌──────────────────┼───────────────────┐
             ▼                  ▼                   ▼
        ┌─────────┐        ┌─────────┐        ┌─────────┐
        │  Redis  │        │  Kafka  │        │   DB    │
        │  Cache  │        │  Queue  │        │ Cluster │
        └─────────┘        └────┬────┘        └────┬────┘
                                │                  │
                           ┌────▼────┐        ┌────▼─────┐
                           │ Workers │        │ Replicas │
                           └─────────┘        └──────────┘

If you can explain why every component exists, you're at a solid intermediate System Design level.
Priority order for you
Given your analytics/data background, I'd prioritize topics like this:
Tier 1 — Must master
Database
SQL/NoSQL
Indexing
Load Balancer
Caching
Redis
Replication
Sharding
Kafka
APIs

Tier 2 — Very important
Microservices
CAP
Consistency
Queues
CDN
WebSockets
Rate limiting
Idempotency

Tier 3 — Advanced
Distributed locks
Leader election
Consistent hashing
Event sourcing
CQRS
Saga pattern
Consensus
Multi-region systems

Don't start with Tier 3. First make Tier 1 extremely strong.
Your 8-week target
After Month 1, you should be able to look at an architecture diagram and understand what every component is doing.
After Month 2, you should be able to take a question like “Design WhatsApp / Uber / YouTube”, start from requirements, estimate scale, choose databases, add cache/queues/replication/sharding, identify bottlenecks, and defend your design choices.
That is the level you should target rather than simply memorizing 20 famous system-design answers.