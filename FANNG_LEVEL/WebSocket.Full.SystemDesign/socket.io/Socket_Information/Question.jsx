Good question 👍 — this is a very common interview trap.

Short answer

👉 WebSocket starts with HTTP headers, but after connection, headers are NOT sent again.

1️⃣ During WebSocket Connection (Handshake)

WebSocket uses HTTP only once to upgrade the connection.

Client → Server (HTTP request)
GET /ws HTTP/1.1
Host: example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: x3JJHMbDL1EzLkh9GBhXDw==
Sec-WebSocket-Version: 13
Authorization: Bearer <JWT>


🔹 This looks like normal HTTP headers, with extra WebSocket-specific headers.

Server → Client (HTTP response)
HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: HSmrc0sMlYUkAGmm5OPpG2HaGWk=


✅ After this → HTTP is gone

2️⃣ After Connection Is Established

❌ NO HTTP headers anymore

Communication happens using WebSocket frames, not HTTP requests.

[WebSocket Frame]
┌─────────────┬──────────┬──────────────┐
│ FIN | OPCODE│ LENGTH   │ PAYLOAD      │
└─────────────┴──────────┴──────────────┘


No headers like Content-Type

No cookies

No Authorization header

No request/response cycle

3️⃣ Comparison: HTTP vs WebSocket Headers

| Feature      | HTTP          | WebSocket             |
| ------------ | ------------- | --------------------- |
| Headers sent | Every request | Only once (handshake) |
| Stateless    | Yes           | No (stateful)         |
| Connection   | Short-lived   | Persistent            |
| Protocol     | HTTP          | WS (after upgrade)    |
| Latency      | Higher        | Very low              |


4️⃣ How Auth Works in WebSocket (Important)

Since headers are sent only once, you must authenticate at connection time.

Common patterns:

✅ JWT in Authorization header
✅ Token in query string
✅ First message = auth payload

ws.send(JSON.stringify({
  type: "AUTH",
  token: "JWT_TOKEN"
}))

5️⃣ Interview Gold Line 🏆

“WebSocket uses HTTP headers only during the initial handshake.
After the protocol upgrade, communication happens via WebSocket frames, not HTTP headers.”


1️⃣ WebSocket (WS)
What it is

A persistent, full-duplex connection between client and server.

How it works

Starts as HTTP

Upgrades to WebSocket

Connection stays open

Server can push data anytime

Direction

➡️ Client ⇄ Server (two-way)

Characteristics

Stateful

Very low latency

Binary + text support

Best for high-frequency updates

Example

Stock trading, chat apps, multiplayer games

Client ⇄⇄⇄⇄⇄ Server
