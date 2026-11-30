🔹 1️⃣ socket.emit (Private / Single Client)
✅ Description

Sends an event to the current connected client only

Example
io.on('connection', (socket) => {
  socket.emit('welcome', 'Hello Client!'); // only this client
});

Use-case

Send personal messages

Acknowledgements

Private data (user-specific)

🔹 2️⃣ io.emit (Broadcast to All Clients)
✅ Description

Sends an event to ALL connected clients

Example
io.on('connection', (socket) => {
  io.emit('announcement', 'New user joined!');
});

Use-case

Global notifications

Chat room announcements

Dashboard updates