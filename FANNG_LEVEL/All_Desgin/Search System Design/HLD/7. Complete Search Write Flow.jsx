7. Complete Search Write Flow

When new product created:

Product Service
   ↓
MongoDB Save
   ↓
Kafka Event
   ↓
Indexing Worker
   ↓
Elasticsearch Index

Important concept:

Async Indexing