CDC is used mostly in medium and large systems where many services need to know when data changes.

Where CDC Is Used
1. E-commerce
User Places Order
      |
PostgreSQL
      |
CDC
      |
Kafka
      |
      +--> Analytics
      +--> Inventory
      +--> Notification
      +--> Recommendation

One database change updates many systems.

2. Social Media
User Creates Post
      |
MongoDB
      |
CDC
      |
Kafka
      |
      +--> Feed Service
      +--> Search Service
      +--> Analytics
3. Banking
Transaction Created
       |
Database
       |
CDC
       |
Kafka
       |
       +--> Fraud Detection
       +--> Audit Service
       +--> Notification Service
4. Search Index Synchronization

Suppose:

MongoDB

stores products.

Search uses:

Elasticsearch

When product changes:

MongoDB
    |
CDC
    |
Kafka
    |
Elasticsearch

Search stays updated automatically.