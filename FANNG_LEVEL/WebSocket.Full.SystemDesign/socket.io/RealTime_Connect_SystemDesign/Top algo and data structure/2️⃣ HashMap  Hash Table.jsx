2️⃣ HashMap / Hash Table

MOST USED DATA STRUCTURE IN BACKEND.

Used In
Session storage
Socket mapping
Cache
Redis
Presence system
Example
userId -> socketId
Architecture
+-------------------+
| HashMap           |
+-------------------+
| 101 -> socketA    |
| 102 -> socketB    |
| 103 -> socketC    |
+-------------------+
Why Important?

Need O(1) lookup.

Realtime systems cannot do:

O(n) search
Real Example

Online users.

onlineUsers[userId] = socket