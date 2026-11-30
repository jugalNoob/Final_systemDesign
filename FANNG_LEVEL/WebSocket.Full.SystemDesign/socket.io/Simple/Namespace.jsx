const chat = io.of('/chat')
const news = io.of('/news')

// reusable handler 🔥
function handleNamespace(namespaceName, namespace) {
  namespace.on('connection', (socket) => {

    console.log(`${namespaceName} connected:`, socket.id)

    // custom event for messages
    socket.on('send_message', (msg) => {
      console.log(`${namespaceName} message:`, msg)

      // send back     or broadcast
      socket.emit('receive_message', msg)
    })

    socket.on('disconnect', () => {
      console.log(`${namespaceName} disconnected:`, socket.id)
    })
  })
}

// apply handler
handleNamespace('chat', chat)
handleNamespace('news', news)



🧠 Namespace Concept (Interview 🔥)
/chat  → chat system
/news  → news system


👉 Separate:

events
logic
users



🧠 Interview Perfect Answer

👉 “Namespaces in Socket.IO allow logical separation of communication channels. Each namespace has its own connection, events, and rooms, making it ideal for multi-feature apps like chat and notifications.”


Use-case

Multi-module apps

Separate features (chat, notifications)

Multi-tenant systems



import { io } from "socket.io-client"

// chat namespace
const chatSocket = io("http://localhost:3000/chat")

chatSocket.emit("send_message", "Hello Chat")

// news namespace
const newsSocket = io("http://localhost:3000/news")

newsSocket.emit("send_message", "Breaking News!")
