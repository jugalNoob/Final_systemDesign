6️⃣ Thundering Herd Problem

All clients hit system simultaneously.

Example:
Cache expires → 50k users request same data → DB overload.

Fix:

Cache warmup

Staggered TTL

Request coalescing