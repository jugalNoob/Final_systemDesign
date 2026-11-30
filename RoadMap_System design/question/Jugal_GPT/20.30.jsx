
LEVEL 8 — RELIABILITY
Q21. What happens if a database goes down?

A production system should have:

Application
    ↓
Database
    X
    ↓
Replica / Failover

Possible techniques:

replication
automatic failover
retries
circuit breaker
timeout
backups
disaster recovery
Q22. What is a timeout?

Never allow a request to wait forever.

Bad:

API
 ↓
External Service
 ↓
waiting...
 ↓
waiting...
 ↓
waiting...

Better:

API
 ↓
External Service
 ↓
3 seconds timeout
 ↓
Fallback/Error
Q23. What is retry?

If a temporary failure occurs:

Request
 ↓
Service
 ↓
Failure
 ↓
Retry
 ↓
Success

But retries should normally use:

Exponential Backoff
+
Jitter
+
Retry Limit

Example:

1 sec
2 sec
4 sec
8 sec
LEVEL 9 — CIRCUIT BREAKER
Q24. What is a circuit breaker?

Suppose payment service is down.

Without circuit breaker:

1000 requests
 ↓
Payment Service
 ↓
1000 failures

With circuit breaker:

API
 ↓
Circuit Breaker
 ↓
Payment Service ❌

Circuit opens:

CLOSED
   ↓
Failures increase
   ↓
OPEN
   ↓
Stop requests
   ↓
Wait
   ↓
HALF OPEN
   ↓
Test request
   ↓
CLOSED

Libraries such as Opossum can implement this pattern in Node.js.

LEVEL 10 — DISTRIBUTED SYSTEMS
Q25. What is a distributed system?

A system where multiple computers work together.

                Load Balancer
                /     |     \
               ↓      ↓      ↓
             API1   API2   API3
               |      |      |
               └──────┼──────┘
                      ↓
                    Redis
                      ↓
                   Database
Q26. What is CAP theorem?

CAP says that during a network partition, a distributed system must choose between:

Consistency
Availability

while partition tolerance is necessary for distributed systems.

CAP:

       Consistency
          /\
         /  \
        /    \
       /      \
Availability ─ Partition

In real distributed systems, network partitions must be tolerated, so the tradeoff is usually between consistency and availability during a partition.

LEVEL 11 — CONSISTENCY
Q27. Strong consistency vs eventual consistency?
Strong consistency

After writing:

DB = 100

every subsequent read sees:

100
Eventual consistency

Different replicas may temporarily have:

Replica1 = 100
Replica2 = 90
Replica3 = 90

Eventually:

100
100
100

Eventual consistency is useful in some highly distributed systems where temporary stale reads are acceptable.

LEVEL 12 — DISTRIBUTED LOCK
Q28. What is distributed locking?

Suppose two workers process the same payment:

Worker 1 ──┐
           ↓
        Payment
           ↑
           |
Worker 2 ──┘

Both might process it.

A distributed lock can ensure:

Worker 1
   ↓
Acquire lock
   ↓
Process
   ↓
Release lock

Redis-based distributed locking is one possible implementation.

LEVEL 13 — IDEMPOTENCY
Q29. What is idempotency?

Suppose payment request is:

POST /payment
Idempotency-Key: abc123

Client retries because of network failure.

Without idempotency:

₹100
₹100

Customer is charged twice.

With idempotency:

Request 1 → SUCCESS
Request 2 → Return previous result

This is extremely important in:

payments
orders
bookings
money transfers
LEVEL 14 — DATABASE TRANSACTIONS
Q30. What is a transaction?

A transaction groups operations into one logical unit.

Example:

Transfer ₹100

Account A
 -100

Account B
 +100

Either both happen or neither happens.

Q31. What is ACID?
A = Atomicity
C = Consistency
I = Isolation
D = Durability
Atomicity

All or nothing.

Consistency

Database remains valid.

Isolation

Concurrent transactions don't improperly interfere.

Durability

Committed data survives failures.