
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