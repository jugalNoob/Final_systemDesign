const mainSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('🟢 Connected:', socket.id)

    socket.on('message', (msg) => {
      console.log('📩 Message:', msg)
    })

    socket.on('disconnect', () => {
      console.log('🔴 Disconnected:', socket.id)
    })
  })
}

export default mainSocket


//App .js file

import express from 'express'
import Mainserver from './main.js'

import http from 'http'
import mainSocket from './Socket.io.jsx'

import { Server } from 'socket.io'

const app = express()
const port = 9000



//this is Socket io ---------------------------->>

const servers = http.createServer(app)
// ✅ Attach Socket.IO
const io = new Server(servers, {
  cors: {
    origin: '*',
  },
})

// ✅ Initialize socket logic
mainSocket(io)




//This export listes Port --------------------->>
const server = Mainserver(app, port)

process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...')
  server.close(() => {
    console.log('✅ Server closed gracefully')
    process.exit(0)
  })
})

export default app
