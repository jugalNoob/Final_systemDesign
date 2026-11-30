
LEVEL 15 — OUTBOX PATTERN
Q32. Why do we need the transactional outbox?

Problem:

DB transaction SUCCESS
       ↓
Kafka publish FAIL

Now:

Database = User created
Kafka = No event

Inconsistent system.

Outbox:

Transaction
   |
   ├── User
   |
   └── Outbox Event

Both are saved in the same database transaction.

Then worker:

Outbox
   ↓
Kafka
   ↓
Consumer

This is a very important production architecture pattern.

LEVEL 16 — RATE LIMITING
Q33. What is rate limiting?

Suppose:

User → 10,000 requests/sec

This can overload your API.

Rate limiter:

User
 ↓
Rate Limiter
 ↓
100 requests/min
 ↓
API

Common algorithms:

Fixed Window
Sliding Window
Token Bucket
Leaky Bucket

Redis is commonly used for distributed rate limiting.

LEVEL 17 — SECURITY
Q34. How do you secure an API?

Important areas:

HTTPS
JWT/session security
Password hashing
RBAC
Input validation
Rate limiting
CORS
CSRF protection where applicable
SQL/NoSQL injection prevention
Secrets management
Audit logging

Password should never be stored like:

password: "123456"

Instead:

passwordHash:
"$2b$..."

using a suitable password-hashing algorithm such as bcrypt or Argon2.

LEVEL 18 — OBSERVABILITY
Q35. How do you monitor a production system?

Three major areas:

Logs
Metrics
Traces
Logs
requestId
userId
endpoint
statusCode
latency
error
Metrics
CPU
Memory
RPS
Latency
Error Rate
Kafka Lag
Redis Hit Rate
DB Connections
Traces

Trace one request across:

API
 ↓
Redis
 ↓
DB
 ↓
Kafka
 ↓
Payment Service
LEVEL 19 — ADVANCED ARCHITECTURE
Q36. Monolith vs Microservices?
Monolith
             Backend
 ┌─────────────────────────┐
 │ Auth                    │
 │ Users                   │
 │ Payments                │
 │ Orders                  │
 │ Notifications           │
 └─────────────────────────┘

Simple to develop initially.

Microservices
API Gateway
     |
 ┌───┼────────┬──────────┐
 ↓   ↓        ↓          ↓
Auth User   Order      Payment

Benefits:

independent deployment
independent scaling
service isolation

Costs:

networking complexity
distributed transactions
observability
deployment complexity
operational overhead

Important interview point: Don't choose microservices simply because they sound advanced.

LEVEL 20 — API GATEWAY
Q37. What does an API Gateway do?
                    Client
                      ↓
                 API Gateway
              /      |       \
             ↓       ↓        ↓
           Auth     User     Order

Responsibilities may include:

routing
authentication
rate limiting
request transformation
TLS termination
logging
load balancing
LEVEL 21 — MESSAGE DELIVERY
Q38. At-most-once vs at-least-once vs exactly-once?
At-most-once
0 or 1 delivery

Message may be lost.

At-least-once
1 or more deliveries

Duplicates can happen.

Exactly-once
Exactly one logical effect

This is much harder in distributed systems.

A practical design often uses:

At-least-once delivery
+
Idempotent consumer
LEVEL 22 — CDN
Q39. What is CDN?

CDN stores content closer to users.

Without CDN:

India → US Server

With CDN:

India → India/Asia Edge

Useful for:

images
CSS
JavaScript
videos
static files
LEVEL 23 — SHARDING
Q40. What is database sharding?

Suppose one database becomes too large.

Instead:

              Users
                |
       ┌────────┼────────┐
       ↓        ↓        ↓
    Shard 1   Shard 2   Shard 3
    A-H       I-P       Q-Z

Data is distributed across databases.

Challenge:

Choosing a good shard key.

Bad shard key can cause:

Hot Shard

while other shards remain underused.