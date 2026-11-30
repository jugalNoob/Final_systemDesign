4️⃣ Consistent Hashing

VERY IMPORTANT.

Problem

Suppose:

10 WebSocket servers

Need route same user to same server.

Solution

Consistent hashing.

Architecture

 HASH RING

  Server1
     |
UserA|
     |
  Server2

Used In:

Load balancing

Redis cluster

Cassandra

WebSocket routing

Why Important?

Without consistent hashing:

Server added → all users reshuffled

Bad for realtime systems.