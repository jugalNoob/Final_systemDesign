
LEVEL 24 — HOT KEY / HOT PARTITION
Q41. What is a hot key?

Suppose:

product:iphone

receives millions of requests.

One Redis key gets enormous traffic.

Possible solutions:

Replication
Local cache
Key splitting
Request coalescing
CDN
Load distribution
LEVEL 25 — BACKPRESSURE
Q42. What is backpressure?

Suppose producer generates:

100,000 events/sec

but consumer handles:

10,000 events/sec

Queue grows:

Producer
   ↓
100k/sec
   ↓
Kafka
   ↓
Consumer
   ↓
10k/sec

Backpressure means controlling the flow so the downstream system isn't overwhelmed.

LEVEL 26 — DEAD LETTER QUEUE
Q43. What is DLQ?

Suppose:

Kafka
 ↓
Consumer
 ↓
Processing fails
 ↓
Retry
 ↓
Retry
 ↓
Retry

After maximum retries:

DLQ

Then developers can investigate or replay the failed event.

LEVEL 27 — SYSTEM DESIGN QUESTION
Q44. Design a URL Shortener.

Example:

Long URL:

https://example.com/products/iphone/12345

Short URL:

https://sho.rt/a8K2x

Architecture:

Client
  ↓
Load Balancer
  ↓
API Server
  ↓
Redis
  ↓
Database

Create:

POST /shorten

Response:

{
  "shortUrl": "sho.rt/a8K2x"
}

Redirect:

GET /a8K2x
      ↓
    Redis
      ↓
   Database
      ↓
Long URL
      ↓
302 Redirect

At scale:

CDN
 ↓
Load Balancer
 ↓
API Servers
 ↓
Redis Cluster
 ↓
Sharded DB
LEVEL 28 — DESIGN INSTAGRAM
Q45. Design Instagram.

Basic architecture:

                   Client
                     ↓
                API Gateway
                     ↓
          ┌──────────┼─────────┐
          ↓          ↓         ↓
        User       Post      Feed
        Service    Service   Service
          |          |         |
          └──────────┼─────────┘
                     ↓
                   Redis
                     ↓
                  Database
                     |
                     ↓
                 Object Store

Images should generally not be stored directly inside the main relational database.

Use object storage:

Image
 ↓
Object Storage
 ↓
CDN
 ↓
User
LEVEL 29 — FEED SYSTEM
Q46. How would you design a social media feed?

Two common approaches:

Fan-out on write

When user posts:

User A posts
   ↓
Generate feeds
   ↓
Followers

Good for read-heavy systems but expensive for users with huge follower counts.

Fan-out on read

When user opens feed:

User
 ↓
Get followed users
 ↓
Fetch posts
 ↓
Merge
 ↓
Return feed

Less write work but potentially more expensive reads.

Large systems often use a hybrid approach.

LEVEL 30 — CHAT SYSTEM
Q47. Design WhatsApp-like chat.
User A
  ↓
WebSocket
  ↓
Gateway
  ↓
Chat Service
  ↓
Message Queue
  ↓
User B

Storage:

Chat
 ↓
Message DB

Presence:

User online?
     ↓
Redis

Real-time connection:

WebSocket
LEVEL 31 — PAYMENT SYSTEM
Q48. Design a payment system.

Production-level flow:

Client
  ↓
Payment API
  ↓
Idempotency Check
  ↓
Order DB
  ↓
Payment Provider
  ↓
Webhook
  ↓
Payment DB
  ↓
Outbox
  ↓
Kafka
  ↓
Notification

Payment state:

PENDING
   ↓
SUCCESS

or:

PENDING
   ↓
FAILED

or:

SUCCESS
   ↓
REFUNDED

Never assume a payment succeeded merely because the initial API call returned successfully; webhook/provider confirmation and reconciliation matter.

LEVEL 32 — ADVANCED PRODUCTION SYSTEM

Now combine everything:

                         USERS
                           |
                           ↓
                         CDN
                           |
                           ↓
                    LOAD BALANCER
                           |
                           ↓
                     API GATEWAY
                           |
        ┌──────────────────┼──────────────────┐
        ↓                  ↓                  ↓
     Auth Service      User Service       Order Service
        |                  |                  |
        └──────────────────┼──────────────────┘
                           ↓
                    Redis Cluster
                           |
        ┌──────────────────┼─────────────────┐
        ↓                  ↓                 ↓
    PostgreSQL          MongoDB           Search
        |                  |                 |
        └──────────────────┼─────────────────┘
                           ↓
                         Kafka
             ┌─────────────┼─────────────┐
             ↓             ↓             ↓
          Email        Analytics       Payment
          Worker         Worker         Worker
             |
             ↓
            DLQ

Observability:
Prometheus → Metrics
Logs → Centralized Logging
Tracing → Distributed Tracing







LEVEL 33 — PRINCIPAL-LEVEL QUESTIONS

At advanced interviews, questions become less about:

"What is Redis?"

and more about:

"Why Redis?"

For example:

Q49. Why Redis instead of database?

Answer:

Redis is useful when we need low-latency access to frequently accessed or ephemeral data. But it introduces cache invalidation, memory cost, eviction, and consistency challenges, so I would use it only where the access pattern justifies it.

Q50. Why Kafka instead of REST?

REST:

Service A
   ↓
Service B

Kafka:

Service A
   ↓
 Kafka
   ↓
Service B

Kafka is useful when:

asynchronous processing is acceptable
multiple consumers need the event
buffering is needed
high throughput is required
replayability is valuable
services should be loosely coupled