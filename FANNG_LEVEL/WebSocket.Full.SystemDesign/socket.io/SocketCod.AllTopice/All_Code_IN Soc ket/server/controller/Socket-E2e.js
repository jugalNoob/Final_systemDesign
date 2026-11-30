

function Testsocket(io, socket) {
  socket.on('message', (ciphertext) => {
    // send to everyone except sender
    socket.broadcast.emit('message', ciphertext)
  })
}

export default Testsocket
