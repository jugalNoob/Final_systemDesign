I’ll use Node.js + Express since you’re already working with Node.js.

🟡 1️⃣ SHORT POLLING (Simple)
👉 Client keeps asking every few seconds
Server (Node.js)
import express from 'express'
const app = express()

let message = "No update"

app.get('/short-poll', (req, res) => {
  res.json({ message })
})

app.listen(3000, () => console.log('Server running'))

Client
setInterval(async () => {
  const res = await fetch('/short-poll')
  const data = await res.json()
  console.log(data.message)
}, 2000)

🔍 Explanation

Client sends request every 2 seconds

Server responds immediately

Connection closes

Wasteful if no update