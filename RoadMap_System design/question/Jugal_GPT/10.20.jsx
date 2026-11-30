
Q11. What is database replication?

We have:

              Primary
             /      \
            ↓        ↓
        Replica1   Replica2

Primary handles writes.

Replicas can handle reads.

Benefits:

read scaling
high availability
disaster recovery
LEVEL 5 — CACHING
Q12. Why do we use Redis?

Suppose database query takes:

100ms

Redis might return frequently accessed data much faster.

Architecture:

Client
  ↓
API
  ↓
Redis
  |
  ├── HIT → Return data
  |
  └── MISS
        ↓
     Database
        ↓
      Redis
        ↓
     Client
Q13. What is cache-aside?

This is one of the most common patterns.

const cached = await redis.get(key);

if (cached) {
    return JSON.parse(cached);
}

const data = await db.find();

await redis.set(key, JSON.stringify(data), {
    EX: 300
});

return data;

Flow:

Request
   ↓
Redis?
 /   \
YES   NO
 |     |
 ↓     ↓
Return DB
       ↓
     Redis
       ↓
     Return
Q14. What is cache invalidation?

Suppose:

DB:
User age = 25

Redis:
User age = 25

User updates age:

DB:
26

but Redis still has:

25

So we invalidate/update the cache.

UPDATE DB
   ↓
DELETE Redis key

This prevents stale data.

LEVEL 6 — API DESIGN
Q15. How would you design a User API?
POST   /users
GET    /users/:id
GET    /users
PATCH  /users/:id
DELETE /users/:id

Example:

GET /users?page=1&limit=20
Q16. Offset pagination vs cursor pagination?
Offset
GET /users?page=10&limit=20

Database may need to skip many records.

Cursor
GET /users?limit=20&cursor=65abc...

Database continues from a known position.

For large datasets, cursor/keyset pagination is often more efficient.

LEVEL 7 — MESSAGE QUEUES
Q17. Why do we need Kafka?

Suppose:

User Signup

requires:

Create User
Send Email
Create Analytics
Send Notification
Update Search

Doing everything synchronously can make the request slow.

Instead:

                API
                 |
                 ↓
             User DB
                 |
                 ↓
               Kafka
          /      |      \
         ↓       ↓       ↓
      Email   Analytics Notification

Kafka provides asynchronous event-driven communication.

Q18. What is a Kafka topic?

A topic is a logical stream of events.

Example:

signup_user

Events:

User1 signup
User2 signup
User3 signup
Q19. What is a Kafka partition?

A topic can have multiple partitions.

signup_user

Partition 0
User1
User4
User7

Partition 1
User2
User5
User8

Partition 2
User3
User6
User9

Partitions allow parallel processing and scalability.

Q20. What is a consumer group?
Topic
 ├── P0 → Consumer 1
 ├── P1 → Consumer 2
 └── P2 → Consumer 3

Consumers in the same group share partitions.

This allows workload distribution.
