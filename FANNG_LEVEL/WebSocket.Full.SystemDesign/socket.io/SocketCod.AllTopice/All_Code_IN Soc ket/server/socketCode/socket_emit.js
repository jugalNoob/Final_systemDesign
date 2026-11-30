// export function initSocket(io , socket) {
//   io.on('connection', (socket) => {
//     console.log('Client connected:', socket.id)

//     socket.on('message', (data) => {
//       socket.emit('reply', 'Message received')
//     })

//     socket.on('disconnect', () => {
//       console.log('Client disconnected:', socket.id)
//     })
//   })
// }

// import Testsocket from './Testsocket'



import  Testsocket from '../controller/test.socket.js'

export function initSocket(io) {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    Testsocket(io, socket)

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id)
    })
  })
}



