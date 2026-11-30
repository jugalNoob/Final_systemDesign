import express from 'express'
import { createServer } from 'node:http'
import { Server } from 'socket.io'
import router from './router/routes.js'
import { initSocket } from './socketCode/socket_emit.js'

const app = express()
const server = createServer(app)

const io = new Server(server, {
  cors: { origin: '*' }
})

app.use(router)
initSocket(io) // 🔥 must be called

server.listen(3000, () => {
  console.log('Server running on port 3000')
})
