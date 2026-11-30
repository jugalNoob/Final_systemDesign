Scaling Concepts Explained in This Architecture
1. Load Balancer

Purpose:

Distribute traffic across many servers

Without it:

1 server overloaded

With it:

10 servers share traffic

Example:

Nginx
AWS ALB
2. CDN

Purpose:

Serve image from nearest location

Example:

India user:

Image served from India CDN node

instead of USA server.

Benefits:

low latency
faster loading
reduced backend traffic
3. Object Storage

Store images/files.

Examples:

Amazon S3
Google Cloud Storage

Why object storage?

Infinite scaling
Cheap storage
Replication
Durability
4. Kafka Queue

After upload:

IMAGE_UPLOADED event

sent to Kafka.

Benefits:

Async processing
Retry support
Loose coupling
Huge scalability
5. Async Workers

Workers consume Kafka messages.

Different workers:

Compression Worker
Thumbnail Worker
AI Moderation Worker

Benefits:

Heavy tasks separated
Easy scaling
Independent deployment
6. Sharding

When MongoDB becomes huge:

1 server cannot hold all data

Split database:

Shard1
Shard2
Shard3

Usually by:

userId
7. Caching

Redis stores:

popular images
feeds
metadata

Benefits:

Fast response
Reduced DB load
8. Compression

Reduce image size.

Example:

20MB → 2MB

Benefits:

Less bandwidth
Faster loading
Lower storage cost
9. Pre-Signed URL

Very important concept.

BAD:

Client → Backend → S3

GOOD:

Client → S3 directly

Backend only generates temporary secure URL.

Benefits:

Less backend traffic
Cheaper infra
Better scaling
10. Horizontal Scaling

Instead of:

1 giant server

Use:

100 small servers

Easy scaling:

Server1
Server2
Server3
Server4

Load balancer distributes requests.

Real Company-Level Concepts Hidden Here

This architecture teaches:

Distributed Systems
CAP Theorem
Eventual Consistency
Async Architecture
Microservices
Fault Tolerance
High Availability
Distributed Caching
Event-Driven Architecture

These concepts are heavily used in:

Netflix
Uber
Instagram
YouTube
Amazon