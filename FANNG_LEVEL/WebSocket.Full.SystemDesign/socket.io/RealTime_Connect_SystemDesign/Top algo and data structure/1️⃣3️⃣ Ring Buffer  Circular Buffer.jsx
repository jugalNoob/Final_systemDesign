1️⃣3️⃣ Ring Buffer / Circular Buffer

VERY IMPORTANT IN STREAMING.

Used In
Audio/video streaming
Kafka internals
Logging systems
Architecture
+---+---+---+---+
| 1 | 2 | 3 | 4 |
+---+---+---+---+
   ^           |
   |___________|
Benefit

Memory reuse.

No continuous allocation.