Producer sends events
        ↓
Kafka stores messages with offsets
partition -3 
        ↓
Consumer reads offset 0 → 100
        ↓
Kafka stores committed offset = 100
        ↓
Consumer crashes
        ↓
Consumer restarts
        ↓
Continues from offset 101




Why Kafka Is Powerful

Traditional queues usually delete messages immediately.

Kafka keeps messages for hours/days/weeks.

Because of offsets:

✅ multiple consumers can read same data
✅ consumers can replay data
✅ systems recover easily
✅ scalable distributed systems become possible

That is why companies like:

Netflix
Uber
LinkedIn

use Kafka for large-scale event systems.

Interview Simple Answer

Offset in Kafka is the position number of a message inside a partition.
It helps Kafka track consumer progress, resume after crashes, replay old messages, and build reliable distributed systems.