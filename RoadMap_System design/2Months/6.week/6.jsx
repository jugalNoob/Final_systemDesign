Week 6 — Reliability & Production Systems

Day 36 — Fault Tolerance

Ask:

What happens if:

- server crashes

- DB crashes

- cache crashes

- network fails

- queue stops

- entire data center fails

System should degrade gracefully.


Day 37 — Retry Mechanism

Example:
Request
 ↓
Failure
 ↓
Retry

But immediate retries can overload server.

Use:

Exponential backoff

1 sec
2 sec
4 sec
8 sec
16 sec

Add:
Jitter
to prevent all clients retrying simultaneously.


Day 38 — Circuit Breaker
Imagine Payment Service down.
Instead of:
retry
retry
retry
retry

Circuit breaker says:
Stop sending requests temporarily.

States:
Closed
Open
Half-Open

Day 39 — Observability

Production system without monitoring is dangerous.

Learn:

Logs

Payment failed for order 123

Metrics

CPU 70%

requests/sec

error rate

latency

Tracing

Request:

API Gateway

→ Order Service

→ Payment Service

→ DB

Trace identifies where delay occurred.


Day 40 — Availability Concepts
Learn:
99%
99.9%
99.99%
99.999%

Approx downtime:
99.9% ≈ 8.76 hours/year

99.99% ≈ 52 minutes/year

Understand SLA vs SLO vs SLI at basic level.


Day 41 — Disaster Recovery


Study:
- Backups
- replication
- multi-region deployment
- failover
Learn:
RPO

How much data can you afford to lose?

RTO

How long can service remain unavailable?


Day 42 — Design Exercise

Design:

Payment System

Architecture:

Client
 ↓
Payment API
 ↓
Payment Service
 ↓
Payment Gateway
 ↓
Bank

Include:

- idempotency
- transaction DB
- retries
- webhook
- queue
- ledger
- reconciliation