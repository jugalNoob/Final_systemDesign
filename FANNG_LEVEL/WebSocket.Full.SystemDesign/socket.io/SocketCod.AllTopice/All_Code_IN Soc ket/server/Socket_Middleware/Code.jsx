7️⃣ Middleware (Auth / Validation)

Run before connection

io.use((socket, next) => {
  if (socket.handshake.auth.token) next()
  else next(new Error('unauthorized'))
})
