🔵 2️⃣ LONG POLLING (Simple)
👉 Server waits until data changes
Server
import express from 'express'
const app = express()

let message = "No update"
let waitingClients = []

app.get('/long-poll', (req, res) => {
  waitingClients.push(res)

  // timeout after 10s
  setTimeout(() => {
    res.json({ message: "No update (timeout)" })
  }, 10000)
})

// simulate update
setTimeout(() => {
  message = "New message!"
  waitingClients.forEach(res => res.json({ message }))
  waitingClients = []
}, 5000)

app.listen(3000)

Client
async function poll() {
  const res = await fetch('/long-poll')
  const data = await res.json()
  console.log(data.message)
  poll() // immediately ask again
}

poll()

🔍 Explanation

Client sends request

Server holds connection

Responds when update OR timeout

Client reconnects immediately