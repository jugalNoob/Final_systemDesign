| Simple Producer                 | Outbox Pattern                  |
| ------------------------------- | ------------------------------- |
| Save DB                         | Save DB + Outbox                |
| Immediately send Kafka          | Worker sends Kafka              |
| Kafka failure can cause problem | Kafka can be temporarily down   |
| Simpler                         | More components                 |
| Good for simple systems         | Good for reliable event systems |
| Possible DB/Kafka inconsistency | Much safer consistency          |
