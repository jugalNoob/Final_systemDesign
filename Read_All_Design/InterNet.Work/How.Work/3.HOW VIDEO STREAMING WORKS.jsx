HOW VIDEO STREAMING WORKS

Example:

Netflix or YouTube

Video split into chunks.

chunk1.ts
chunk2.ts
chunk3.ts

Player downloads chunk-by-chunk.

Called:

HLS
MPEG-DASH

Benefits:

Adaptive quality
Fast buffering
Resume support
HOW CHAT APPS WORK

Example:

WhatsApp
Discord

Using:

WebSocket
Client <=====> Server

Real-time duplex communication.

HOW GOOGLE SEARCH WORKS

Google has:

Crawlers
Indexing systems
Ranking algorithms
Huge distributed databases

Search flow:

Search Query
   │
   ▼
Index Servers
   │
   ▼
Ranking Engine
   │
   ▼
Top Results
HOW SOCIAL MEDIA WORKS

Example:

Instagram
Facebook

Backend systems:

CDN
Cache
Database
Kafka
Recommendation systems
Notification systems
INTERNET SPEED DEPENDS ON
Bandwidth
Latency
Packet loss
DNS speed
Server distance
Routing quality
WiFi quality
LATENCY EXAMPLE
India -> USA = higher latency
India -> Mumbai CDN = low latency