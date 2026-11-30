4. Quorum Algorithm (Majority rule)
Why needed

Ensure consistency in distributed writes.

Step-by-step

If you have N replicas:

Write succeeds if:
ACK ≥ (N/2 + 1)


Example:

3 nodes → need 2 ACKs
Where used
Cassandra
DynamoDB
Kafka ISR (in-sync replicas)
MongoDB write concern
In your project

👉 Kafka “acks=all”
👉 MongoDB writeConcern: majority