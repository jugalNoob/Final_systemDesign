1. Download System (Offline Video)

When you click download:

YouTube Server
      ↓
Encrypted Video Chunks
      ↓
Mobile App Storage
      ↓
Stored in Phone Memory

The app stores:

video chunks
audio chunks
metadata
encryption keys

inside app storage.

Example:

Android/data/com.google.youtube/

(Encrypted, not normal MP4)

So even without internet:

Phone → reads local file → plays video





2. Watch Later System (No Local Video Storage)

When you click “Watch Later”:

User clicks button
      ↓
Frontend sends API request
      ↓
Backend saves videoId in database
      ↓
Done

Only a small record is stored.

Example database row:

{
  "userId": "U101",
  "playlist": "watch_later",
  "videoId": "VID999",
  "addedAt": "2026-05-14"
}

This is tiny data.

NOT the video itself.

Real Flow
Step 1 — User Clicks

Frontend:

POST /watchlater
{
   userId: "U101",
   videoId: "VID999"
}
Step 2 — Load Balancer
Mobile App
    ↓
Load Balancer
    ↓
API Servers


Step 3 — Backend Service


WatchLater Service

Checks:

user authenticated?

video exists?

duplicate already exists?


Step 4 — Database Save

Usually:

MySQL

PostgreSQL

Cassandra

Spanner

Stores:

(userId, videoId)

Architecture ASCII
            USER
              │
              ▼
      YouTube Mobile/Web
              │
              ▼
        API Gateway
              │
      ┌───────┴────────┐
      ▼                ▼
 WatchLater API    Video API
      │
      ▼
 Redis Cache
      │
      ▼
 Database Cluster
      │
      ▼
 Save:
 (userId, videoId)

::--:: Why It Is Fast

Because only IDs are stored.

Example:

Video size = 500 MB

Stored data = maybe 50 bytes

Huge difference.

;-: When You Open “Watch Later”

YouTube does:

GET /watchlater/U101

Database returns:

[
  "VID1",
  "VID2",
  "VID3"
]

Then another service fetches:

thumbnail
title
duration
creator
views


:-: Cache System

Popular users use cache.

Example:

Redis

Key:
watchlater:U101

Value:


[VID1, VID2, VID3]

So database is not hit every time.



:-: Why You Still Need Internet

Because actual video is NOT on device.


Only references exist:

videoId

Actual streaming happens from CDN servers.


Streaming Flow

Watch Later List
      ↓
Click Video
      ↓
YouTube CDN
      ↓
Video Chunks Stream
      ↓
Player Buffer
      ↓
Play


Scalable Design

For billions of users:

Database Sharding
Shard 1 → Users A-F
Shard 2 → Users G-M
Shard 3 → Users N-Z

or:

hash(userId) % N

High Scale Optimizations


1. Redis Cache

Fast reads.

2. Kafka Event

When adding video:

Add WatchLater
      ↓
Kafka Event
      ↓
Analytics

Recommendation System

Notifications

Useful for:

recommendations
ML
trending analytics

Interview-Level Answer

If interviewer asks:

“How does YouTube Watch Later work?”


:: ---- :: 

Good answer:

Watch Later is not video storage.

It stores only mappings between
userId and videoId in distributed databases.

Actual video stays in YouTube storage/CDN.

Frontend fetches the playlist metadata,
then streams the video on demand.

Redis caching, sharding, and async systems

like Kafka help scale for billions of users.