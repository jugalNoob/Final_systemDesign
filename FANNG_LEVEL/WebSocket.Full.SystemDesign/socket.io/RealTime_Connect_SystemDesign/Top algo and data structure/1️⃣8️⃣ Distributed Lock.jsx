1️⃣8️⃣ Distributed Lock
Used In
Payment systems
Inventory systems
Realtime updates
Problem

Two servers updating same resource.

Solution

Redis lock.

Architecture
Server1 -> LOCK
Server2 -> WAIT