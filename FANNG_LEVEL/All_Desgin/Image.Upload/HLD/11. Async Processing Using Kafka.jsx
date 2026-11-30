11. Async Processing Using Kafka

Very important scaling concept.

Instead of:

upload → compress → save

Use async architecture.

Flow:

Upload Service
    ↓
Kafka Topic
    ↓
Image Processing Worker
    ↓
Compression
    ↓
Thumbnail Generation

Benefits:

upload becomes fast
processing scalable
retry possible

Since you already study Kafka architecture, this is a real production use case.