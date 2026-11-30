🟢 3️⃣ SSE (Server-Sent Events)
👉 One open connection, server keeps sending data
Server
import express from 'express'
const app = express()

app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')

  const interval = setInterval(() => {
    res.write(`data: ${new Date().toISOString()}\n\n`)
  }, 2000)

  req.on('close', () => {
    clearInterval(interval)
  })
})

app.listen(3000)

Client (Browser)
const eventSource = new EventSource('/events')

eventSource.onmessage = (event) => {
  console.log(event.data)
}

🔍 Explanation

Single HTTP connection

Server pushes data

Auto reconnect

Very scalable for read-only updates