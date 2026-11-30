Month 2 — Advanced System Design

Week 5 — Communication & Service Architecture

Day 29 — Monolith vs Microservices

Monolith:

Application

├── Users
├── Orders
├── Payments
└── Notification

Everything together.

Microservices:

User Service

Order Service

Payment Service

Notification Service

Understand trade-offs.

Do not say:


Microservices are always better.

They introduce:

- network latency

- distributed failures

- deployment complexity

- monitoring complexity

Day 30 — API Gateway


Architecture:

Mobile App
    ↓
API Gateway
   / | \
User Order Payment

Responsibilities:

- authentication

- rate limiting

- routing

- logging

- versioning


Day 31 — Rate Limiting

Example:

API limit:

100 requests/minute/user

Algorithms:

- Token bucket
- Leaky bucket
- Fixed window
- Sliding window

Very common interview question.



Day 32 — WebSockets
HTTP:
Client → Request
Server → Response

WebSocket:
Client ↔ Server

Persistent connection.

Useful:

- Chat

- Live scores

- stock prices

- multiplayer games


Day 33 — Long Polling / SSE

Understand differences:

Polling

Long Polling

SSE

WebSocket

Typical recommendation:


Chat → WebSocket

Live news feed → SSE can work

Traditional APIs → HTTP

Day 34 — Service Discovery

In microservices:

Order Service
 ↓
Where is Payment Service?

Service registry answers that.


Learn:

- Service registry

- DNS service discovery

- health checking

Day 35 — Design Exercise

Design:
Uber
Components:
User App
Driver App
Location Service
Trip Service
Matching Service
Payment Service
Notification Service

Think deeply about:

Driver location updates

Nearest driver

Real-time communication

Trip states

Payment