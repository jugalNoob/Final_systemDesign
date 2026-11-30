| Metric          | Meaning          |
| --------------- | ---------------- |
| consumer lag    | pending messages |
| messages/sec    | throughput       |
| rebalance count | instability      |
| failed messages | errors           |
| retry count     | poison messages  |
| partition skew  | uneven load      |



These are advanced Apache Kafka monitoring metrics used in production systems.

They help detect:

slow consumers
overloaded partitions
crashes
retry storms
uneven traffic
broker instability