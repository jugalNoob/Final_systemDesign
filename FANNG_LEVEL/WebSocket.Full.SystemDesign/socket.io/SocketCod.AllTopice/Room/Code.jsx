🧩 Code Example
1️⃣ Server-side: Rooms
import { Server } from 'socket.io'

const io = new Server(9000)

// Chat namespace
const chat = io.of('/chat')

chat.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  // Join a room
  socket.on('joinRoom', (roomName) => {
    socket.join(roomName)
    console.log(`User ${socket.id} joined room ${roomName}`)
    socket.to(roomName).emit('message', 'A new user joined the room!')
  })

  // Send message to a room
  socket.on('sendMessage', ({ roomName, message }) => {
    chat.to(roomName).emit('message', message)
  })
})

2️⃣ Client-side: Rooms
import { io } from 'socket.io-client'

const socket = io('http://localhost:9000/chat')

// Join a room
socket.emit('joinRoom', 'room1')

// Send message to room1
socket.emit('sendMessage', { roomName: 'room1', message: 'Hello Room 1!' })

// Listen for messages
socket.on('message', (msg) => {
  console.log('Room message:', msg)
})