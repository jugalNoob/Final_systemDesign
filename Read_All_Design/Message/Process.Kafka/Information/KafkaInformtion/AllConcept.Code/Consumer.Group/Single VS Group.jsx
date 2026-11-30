✅ Behavior:

Kafka divides partitions among the group consumers.

Example: Topic has 3 partitions, group has 2 consumers:

Consumer 1 → Partition 0,1

Consumer 2 → Partition 2

Each partition is read by only one consumer → prevents duplicate processing.

If a consumer fails, Kafka rebalances partitions automatically.


| Feature              | Single Consumer                               | Consumer Group                                             |
| -------------------- | --------------------------------------------- | ---------------------------------------------------------- |
| `groupId`            | `undefined`                                   | `"signup-group"`                                           |
| Partition Assignment | Reads **all partitions**                      | Kafka **assigns partitions across consumers in the group** |
| Scaling              | Not scalable (other consumers duplicate work) | Scalable, partitions split among consumers                 |
| Offset Tracking      | No auto-tracking, you must manage             | Kafka tracks offsets **per group**                         |
| Use Case             | Testing / debugging                           | Production / load balancing / parallel processing          |
