10. Kafka Partitioning Algorithm
Step-by-step
Producer sends message
Key is hashed (userId/email)
Hash % partitions
Message goes to that partition
Consumer group reads partitions
Where used
Kafka
Event-driven systems
In your project

👉 Signup events
👉 Email processing
👉 Logging pipelines