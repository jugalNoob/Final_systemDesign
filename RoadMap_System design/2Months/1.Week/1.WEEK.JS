Week 1 — System Design Basics + Networking
Goal
Pehle ye samjho ki jab user app me koi button
 press karta hai toh request backend 
 tak kaise jaati hai.


Day 1 — What is System Design?

Understand:
- What is a system?
- Functional requirements
- Non-functional requirements
- High-level design
- Low-level design
- Scalability
- Availability
- Reliability
- Maintainability
- Fault tolerance



Example:
Suppose design karna hai YouTube.


Functional requirements:
- User video upload kare
- Video dekhe
- Search kare
- Like/comment kare



Non-functional requirements:
- Videos fast load hon
- System millions of users handle kare
- Data lose na ho
- Service highly available ho
System design ka first lesson:
Pehle features nahi, requirements define karo.

Day 2 — Client-Server Architecture
Study:
User
 ↓
Mobile/Web App
 ↓
Internet
 ↓
Server
 ↓
Database

Learn:

- Client kya hota hai

- Server kya hota hai

- Frontend vs backend

- Request/response

- Stateless server

- Stateful server

Example:
Instagram login:
Mobile App
   ↓
POST /login
   ↓
Instagram Server
   ↓
Database
   ↓
User verification
   ↓
Authentication token

Day 3 — HTTP, HTTPS, REST APIs
Learn:
- HTTP
- HTTPS
- GET
- POST
- PUT
- PATCH
- DELETE
- HTTP status codes


Important:

200 → Success
201 → Created
400 → Bad Request
401 → Unauthorized
403 → Forbidden
404 → Not Found
500 → Server Error

REST API example:

GET /users/101
POST /users
DELETE /users/101

Understand:
API = communication contract between services.


Day 4 — DNS + IP + TCP/IP

Understand request:

google.com
   ↓
DNS
   ↓
142.x.x.x
   ↓
Server

Study:

- Domain name
- IP address
- DNS
- TCP
- UDP
- Port
- TLS
You don't need networking at CCNA level.

Just understand how:

Browser → DNS → Server → Response

works.


Day 5 — Latency, Throughput and Bandwidth

These are extremely important.

Latency

Request complete hone me kitna time laga.

Example:

API response = 120 ms

Throughput

System kitni requests handle kar raha hai.

Example:

10,000 requests/sec

Bandwidth


Kitna data network par transfer ho sakta hai.
Interview me difference clear hona chahiye.


Day 6 — Estimation Basics


System design me back-of-the-envelope
 estimation important hai.


Example:

Suppose:

10 million users/day


Requests per second:

10,000,000 / 86,400

≈ 116 requests/sec

Peak traffic assume 5×:

≈ 580 requests/sec

Also learn:
- KB
- MB
- GB
- TB
- requests/sec
- storage estimation
Practice:
Estimate Instagram daily image storage.


Day 7 — Revision + Mini Design

Design:

URL Shortener

Example:


https://abc.com/x7Y9

Think:
- User URL submit kare
- Short URL generate ho
- Database me mapping save ho
- Short URL open karne par redirect ho



Basic architecture:
Client
 ↓
Load Balancer
 ↓
URL Service
 ↓
Database