5️⃣ SSE (Server Sent Events)

Server continuously sends updates.

Server → Client → Client → Client

Only one-way communication.

Used in:

Stock updates
Crypto price
Notification feed
Live dashboard

Node.js:

res.write("data: hello\n\n");

Problem:

Browser connection limits
One direction only