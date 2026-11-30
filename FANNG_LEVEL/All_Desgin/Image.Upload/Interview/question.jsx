21. Common Interview Questions
Q1 Why not store images in MongoDB?

Because:

binary huge
expensive RAM
slow performance
Q2 Why S3?

Because:

scalable
durable
cheaper
distributed
Q3 Why Kafka?

Because:

async processing
retry
decoupling
scalable workers
Q4 Why CDN?

Because:

low latency
global delivery
reduced backend load
22. Advanced Company-Level Features

Used by large companies:

Deduplication

Same image hash:

SHA256(image)

Avoid duplicate storage.

AI Moderation

Detect:

nudity
violence
spam
Chunk Upload

Large file split:

chunk1
chunk2
chunk3

Good for slow internet.

Resumable Upload

If internet breaks:

continue from chunk 5
23. Real Tech Stack Example

Backend:

Node.js
Express.js

Storage:

S3

Queue:

Apache Kafka

Database:

MongoDB

Cache:

Redis

Infra:

Docker
Kubernetes