Producer sends message
        ↓
Kafka topic offset increases
        ↓
Consumer receives message
        ↓
latestOffset updated
        ↓
Consumer processes message
        ↓
consumerOffset committed
        ↓
Monitoring calculates lag
        ↓
Prometheus stores metric
        ↓
Grafana graphs lag





Producer sends messages
        ↓
Topic stores offsets
        ↓
Consumer processes messages
        ↓
Consumer commits offsets
        ↓
Monitoring calculates lag
        ↓
Prometheus stores metrics
        ↓
Grafana graphs lag


Important Kafka Concept

| Type            | Meaning                 |
| --------------- | ----------------------- |
| latest offset   | newest message in topic |
| consumer offset | last processed message  |
| lag             | unprocessed messages    |




These are advanced Apache Kafka monitoring metrics used in production systems.

They help detect:

slow consumers
overloaded partitions
crashes
retry storms
uneven traffic
broker instability