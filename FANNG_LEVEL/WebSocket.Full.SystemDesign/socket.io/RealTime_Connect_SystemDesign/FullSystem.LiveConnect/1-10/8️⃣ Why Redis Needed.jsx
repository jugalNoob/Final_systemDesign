8️⃣ Why Redis Needed?

Suppose:

User A connected to Server-1
User B connected to Server-2

Need message synchronization.

Solution:

Server-1 → Redis Pub/Sub → Server-2

Redis broadcasts event.