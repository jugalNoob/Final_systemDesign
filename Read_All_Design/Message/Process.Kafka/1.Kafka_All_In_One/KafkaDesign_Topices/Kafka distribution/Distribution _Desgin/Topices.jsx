🎯 Interview Summary (Short Answer)

Kafka is a distributed log system where:

Data is stored in topics → partitions
Brokers manage storage
Producers write events
Consumers read via consumer groups
Replication ensures fault tolerance
Partitioning ensures scalability



Below is a real-world Kafka Failure Simulation System that demonstrates:

🔥 retry storm
🔥 consumer lag
🔥 broker crash
🔥 recovery behavior

This is the kind of setup companies use internally (Netflix/Uber style chaos testing).