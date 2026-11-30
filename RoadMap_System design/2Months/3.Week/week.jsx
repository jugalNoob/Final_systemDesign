Week 3 — Scaling Systems

Day 15 — Vertical vs Horizontal Scaling

Vertical scaling

8 GB RAM → 64 GB RAM
4 CPU → 32 CPU

More powerful machine.

Horizontal scaling

Server 1
Server 2
Server 3
Server 4

More machines.

For huge systems, horizontal scaling is
 generally more important.


Day 16 — Load Balancer
Without:
Users
 ↓
Server

With:
            Users
              ↓
        Load Balancer
       /      |      \
Server 1 Server 2 Server 3

Learn algorithms:
- Round robin
- Weighted round robin
- Least connections
- IP hash
Understand health checks.


Day 17 — Stateless Architecture
Important principle:
Avoid storing session locally:
Bad:
User
 ↓
Server 1
 ↓
Session stored here

Next request may go to Server 2.
Better:
Server
 ↓
Redis / shared session storage

Then any server can handle the request.


Day 18 — Caching
Caching is extremely important.
Architecture:
Client
 ↓
Server
 ↓
Cache
 ↓
Database

If data is in Redis:
Cache Hit → return immediately

Otherwise:
Cache Miss
↓
Database
↓
Update Cache
↓
Return

Study:
- Cache-aside
- Write-through
- Write-back
- TTL
- Eviction


Day 19 — Cache Problems
Learn:
Cache penetration
Requesting keys that don't exist.
Cache stampede
Popular cache key expires and thousands of requests hit DB simultaneously.
Cache avalanche
Many cache keys expire together.
Stale data
Cache and DB differ.
Understand solutions:
- TTL randomization
- Locking
- negative caching
- cache invalidation


Day 20 — CDN
CDN stores static content closer to users.
Without CDN:
India User
 ↓
US Server

With CDN:
India User
 ↓
India CDN Edge

Useful for:
- Images
- Videos
- CSS
- JS
- static files


Examples of concepts:

- Edge server

- Origin server

- Cache expiration


Day 21 — Design Exercise


Design:

Instagram Feed

Basic architecture:

User
 ↓
Load Balancer
 ↓
Feed Service
 ↓
Cache
 ↓
Database

Think about:

- Upload image

- Store image

- Retrieve feed

- Likes

- Followers

- CDN

- Cache