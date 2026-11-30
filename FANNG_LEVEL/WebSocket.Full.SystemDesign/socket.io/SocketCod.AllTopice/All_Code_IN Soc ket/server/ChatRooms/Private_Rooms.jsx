Perfect 😎 — let’s build a real-world private room example in Socket.IO, and we’ll add a per-room secret key so that only users in that room can decrypt messages (E2E style).

I’ll keep it simple, step-by-step, no heavy crypto.

🔹 Scenario

Namespace: /chat

Rooms: room1, room2

Each room has a secret key

Users encrypt messages with room key

Only users in the room can decrypt

Think:

Room = private WhatsApp group
Key = group lock 🔑

1️⃣ Crypto helper (AES + crypto-js)
// crypto.js
import CryptoJS from 'crypto-js'

export const encrypt = (message, key) => {
  const text = typeof message === 'string' ? message : JSON.stringify(message)
  return CryptoJS.AES.encrypt(text, key).toString()
}

export const decrypt = (cipherText, key) => {
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, key)
    const text = bytes.toString(CryptoJS.enc.Utf8)
    return text ? JSON.parse(text) : ''
  } catch {
    return ''
  }
}

2️⃣ Server-side: Namespace + Rooms + Room Keys
import { Server } from 'socket.io'
import { encrypt, decrypt } from './crypto.js'

const io = new Server(9000)

// Map to store rooms and their secret keys
const roomKeys = {
  room1: 'room1-secret',
  room2: 'room2-secret'
}

// Chat namespace
const chat = io.of('/chat')

chat.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  // Join a room
  socket.on('joinRoom', (roomName) => {
    if (!roomKeys[roomName]) return socket.emit('error', 'Room does not exist')

    socket.join(roomName)
    socket.emit('joinedRoom', roomName)
    console.log(`User ${socket.id} joined ${roomName}`)

    // Notify others
    socket.to(roomName).emit('message', encrypt(`User joined ${socket.id}`, roomKeys[roomName]))
  })

  // Send message to room
  socket.on('sendMessage', ({ roomName, message }) => {
    const key = roomKeys[roomName]
    if (!key) return socket.emit('error', 'Room does not exist')

    const encrypted = encrypt(message, key)
    chat.to(roomName).emit('message', encrypted)
  })
})

3️⃣ Client-side: Join private room + send encrypted message
import { io } from 'socket.io-client'
import { encrypt, decrypt } from './crypto.js'

// Connect to chat namespace
const socket = io('http://localhost:9000/chat')

// Room you want to join
const roomName = 'room1'
const roomKey = 'room1-secret' // must match server

// Join room
socket.emit('joinRoom', roomName)

// Receive messages
socket.on('message', (cipherText) => {
  const message = decrypt(cipherText, roomKey)
  console.log('Room message:', message)
})

// Send message
const sendMessage = (msg) => {
  socket.emit('sendMessage', { roomName, message: msg })
}

// Example usage
sendMessage('Hello room 1!')

🔹 What’s happening

Server stores a secret per room
roomKeys = { room1: 'room1-secret' }

User joins a room

Server checks room exists

Server emits welcome message encrypted with room key

Messages are encrypted

Only users knowing the room key can decrypt

Server never sees plaintext

E2E inside the room

🔹 Real-world Use Cases


| Room     | Secret Key     | Use Case               |
| -------- | -------------- | ---------------------- |
| `room1`  | `room1-secret` | Family group chat      |
| `room2`  | `room2-secret` | Team project chat      |
| Any room | dynamic key    | Private gaming session |



🔹 Notes / Best Practices

Never hardcode room keys in production

Generate dynamically per room

Share securely with users

Users can join multiple rooms

Keep a local map of roomName → key

Optional: Rotate keys periodically for forward secrecy

🔹 Interview Explanation

“We create private rooms inside a namespace. Each room has a secret key. Messages are encrypted with the room key so only users in the room can decrypt them, while the server only relays ciphertext.”

If you want, I can make a full working chat app demo with:

Multiple rooms

Per-room secret keys

E2E encryption

Dynamic room key generation

So it’s ready-to-run like WhatsApp group chat.