1️⃣ Server-side: Create namespaces
import { Server } from 'socket.io'

const io = new Server(9000)

// Chat namespace
const chat = io.of('/chat')

// Admin namespace
const admin = io.of('/admin')

2️⃣ Handle connection per namespace
chat.on('connection', (socket) => {
  console.log('User connected to CHAT')

  socket.on('message', (msg) => {
    chat.emit('message', msg)
  })
})

admin.on('connection', (socket) => {
  console.log('Admin connected')

  socket.on('alert', (msg) => {
    admin.emit('alert', msg)
  })
})

3️⃣ Client-side: Connect to a namespace
Chat client
import { io } from 'socket.io-client'

const chatSocket = io('http://localhost:9000/chat')

chatSocket.emit('message', 'Hello Chat 👋')

chatSocket.on('message', (msg) => {
  console.log(msg)
})

Admin client
const adminSocket = io('http://localhost:9000/admin')

adminSocket.emit('alert', 'Server down 🚨')

adminSocket.on('alert', (msg) => {
  console.log(msg)
})
