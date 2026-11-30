🔹 3️⃣ Fault Handling

| Feature           | BullMQ FlowProducer                                         | Fan-Out Pattern                              |
| ----------------- | ----------------------------------------------------------- | -------------------------------------------- |
| Failure Isolation | Each step can retry; child jobs may not run if parent fails | Each consumer can retry independently        |
| Retry             | Built-in per job (attempts + backoff)                       | Depends on consumer implementation or broker |
| DLQ               | Yes, built-in                                               | Often implemented at broker (Kafka)          |


