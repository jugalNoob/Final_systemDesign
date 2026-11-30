notifications

🔹 4️⃣ Rooms (Group Messaging)
✅ Description

Group clients logically

Send to a specific room

Clients can join/leave rooms dynamically

Example
io.on('connection', (socket) => {
  socket.join('room1'); // join a room

  socket.to('room1').emit('roomMessage', 'Hello Room!'); // all in room except sender
  io.in('room1').emit('roomMessageAll', 'Hello Everyone!'); // all in room including sender
});

Use-case

Private chat rooms

Game lobbies

Topic-based notifications

🔹 5️⃣ Namespaces (Separate Channels)
✅ Description

Logical separation on the same Socket.IO server

Helps scale and organize events

Example
const chat = io.of('/chat');
const news = io.of('/news');

chat.on('connection', (socket) => {
  socket.emit('chatWelcome', 'Welcome to chat!');
});

news.on('connection', (socket) => {
  socket.emit('newsWelcome', 'Breaking news!');
});

Use-case

Multi-module apps

Separate features (chat, notifications)

Multi-tenant systems

🔹 6️⃣ Acknowledgements (Events with Response)
socket.emit('check', 'Are you online?', (response) => {
  console.log('Client says:', response);
});


Lets server wait for client confirmation

Works both ways (client → server, server → client)