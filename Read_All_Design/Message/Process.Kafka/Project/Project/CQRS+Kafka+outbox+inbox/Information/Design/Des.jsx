Client
  |
  v
Controller
  |
  v
User Service
  |
  +-------------------+
  | Mongo Transaction |
  +-------------------+
       |
       +--> Users Collection
       |
       +--> Outbox Collection
       |
       v
     Commit

--------------------------------

Outbox Worker
       |
       v
Find PENDING Events
       |
       v
Kafka Producer
       |
       v
Kafka Topic
       |
       v
Kafka Consumer
       |
       v
Email / Notification / Audit