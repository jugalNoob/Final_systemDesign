import express from 'express'
import http from 'http'
import { Server } from 'socket.io'

import mainSocket, { EVENTS} from './socket.io.js'

const app = express()
const port = 9000

const server = http.createServer(app)
const io = new Server(server)

mainSocket(io)

app.listen(port, () => {
  console.log(`🚀 Server running on ${port}`)
//   console.log(`Socket version: ${version}`)
})




///Main js


export const EVENTS = {
  MESSAGE: 'message',
  JOIN: 'join'
}

export function healthCheck() {
  return 'ok'
}

export default function mainSocket(io) {
  console.log('🔌 Socket started')

  io.on('connection', (socket) => {
    console.log('🟢 Connected:', socket.id)

    socket.on(EVENTS.MESSAGE, (msg) => {
      console.log('📩 Message:', msg)

      socket.emit(EVENTS.MESSAGE, 'Hello')
    })

    socket.on('disconnect', () => {
      console.log('🔴 Disconnected:', socket.id)
    })
  })
}
