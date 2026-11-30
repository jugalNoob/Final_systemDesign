Unlike traditional HTTP (where the client must always ask for data), WebSockets allow for a persistent, stateful, and full-duplex connection.

How the Design Works

1: Handshake: The client sends an initial HTTP request asking to "upgrade" to WebSockets.

2: Stateful Connection: Once the connection is open, the server "remembers" the client. 
It doesn't need to re-authenticate or re-establish headers for every message.

3: Full-Duplex (Bi-directional): Both the client and server can push data at any time. 
In your stock market example, the server pushes price updates the millisecond they
 change, without waiting for the client to refresh.

[ CLIENT ]                                [ STOCK MARKET SERVER ]
    (Browser/Mobile)                            (Node.js/Go/Python/Java)
           |                                               |
           |  1. HTTP Upgrade Request                      |
           |---------------------------------------------->|
           |  (Header: Connection: Upgrade)                |
           |                                               |
           |  2. 101 Switching Protocols                   |
           |<----------------------------------------------|
           | (TCP Connection remains OPEN)                 |
           |                                               |
           |          [ ESTABLISHED SOCKET ]               |
           |===============================================|
           |                                               |
           |  3. Client subscribes to "AAPL"               |
           |---------------------------------------------->|
           |                                               |
           |  4. Server pushes update: "AAPL: $150.25"     |
           |<----------------------------------------------|
           |                                               |
           |  5. Server pushes update: "AAPL: $150.30"     |
           |<----------------------------------------------|
           |                                               |
           |          [ CONTINUOUS DUPLEX ]                |
           | <---------- (Heartbeat/Keep-alive) ---------> |
           |                                               |
           |===============================================|
           |                                               |
           |  6. Client Closes / Network Loss              |
           |---------------------------------------------->|
           |          (Connection Terminated)              |




           ✅ Refined Key Technical Characteristics (Improved)

           | Feature                   | Improved Explanation                                                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Stateful Connections**  | Each client keeps a persistent WebSocket connection. Client metadata (userId, subscriptions, symbols) stored in **Map (single node)** or **Redis (multi-node)** |
| **Ultra-Low Latency**     | One TCP handshake only (WebSocket). No repeated HTTP calls for every price tick                                                                                 |
| **Event-Driven**          | Server pushes updates **only when a trade/price event occurs**                                                                                                  |
| **Full Duplex**           | Client ↔ Server can send and receive data simultaneously                                                                                                        |
| **Message Format**        | JSON for normal feeds, Binary (Protobuf / MessagePack) for HFT / raw tick data                                                                                  |
| **Scalable**              | Horizontal scaling using **Redis Pub/Sub / Kafka**                                                                                                              |
| **Backpressure Handling** | Slow clients are throttled or disconnected                                                                                                                      |
| **Fault Tolerant**        | Reconnect + resubscribe logic on client                                                                                                                         |

