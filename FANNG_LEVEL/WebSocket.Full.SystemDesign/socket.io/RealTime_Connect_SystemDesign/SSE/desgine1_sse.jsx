[ BROWSER CLIENT ]                      [ STOCK ENGINE SERVER ]
             |                                           |
             |   1. Establish Stream (HTTP)              |
             |   Header: Accept: text/event-stream       |
             |------------------------------------------>|
             |                                           |
             |   2. Connection Acknowledged              |
             |   Header: Content-Type: text/event-stream |
             |<------------------------------------------|
             |                                           |
             |      [ PERSISTENT OPEN PIPE ]             |
             |                                           |
             |   3. Data Packet (Price Update)           |
             |<--------- event: ticker                   |
             |           data: {"symbol":"TSLA", "p":210}|
             |                                           |
             |   4. Data Packet (Price Update)           |
             |<--------- event: ticker                   |
             |           data: {"symbol":"TSLA", "p":212}|
             |                                           |
             |   5. Keep-Alive (Heartbeat)               |
             |<--------- : heart-beat comment            |
             |                                           |
             |   6. Auto-Reconnect (if dropped)          |
             |------------------------------------------>|
             |   Header: Last-Event-ID: 101              |




             Server-Sent Events (SSE) Design
SSE is a specialized "streaming" protocol. Unlike WebSockets (which is a two-way street), SSE is a one-way street where the server pushes data to the client over a single, long-lived HTTP connection.

It is the "Goldilocks" solution for stock tickers because it is more efficient than Long Polling but simpler to implement than WebSockets.

SSE Advanced System Architecture
In this design, the client makes one request, and the server keeps the "faucet" open, dripping data updates whenever the stock price changes.

Plaintext

      [ BROWSER CLIENT ]                      [ STOCK ENGINE SERVER ]
             |                                           |
             |   1. Establish Stream (HTTP)              |
             |   Header: Accept: text/event-stream       |
             |------------------------------------------>|
             |                                           |
             |   2. Connection Acknowledged              |
             |   Header: Content-Type: text/event-stream |
             |<------------------------------------------|
             |                                           |
             |      [ PERSISTENT OPEN PIPE ]             |
             |                                           |
             |   3. Data Packet (Price Update)           |
             |<--------- event: ticker                   |
             |           data: {"symbol":"TSLA", "p":210}|
             |                                           |
             |   4. Data Packet (Price Update)           |
             |<--------- event: ticker                   |
             |           data: {"symbol":"TSLA", "p":212}|
             |                                           |
             |   5. Keep-Alive (Heartbeat)               |
             |<--------- : heart-beat comment            |
             |                                           |
             |   6. Auto-Reconnect (if dropped)          |
             |------------------------------------------>|
             |   Header: Last-Event-ID: 101              |


             8️⃣ WHEN SSE IS THE BEST CHOICE 🥇

✔ Live dashboards
✔ Stock prices (view only)
✔ Notifications
✔ Logs streaming
✔ Monitoring systems
✔ Admin panels


🎯 INTERVIEW ONE-LINER (MEMORIZE)

“SSE uses a single long-lived HTTP connection to push server events to clients, making it ideal for scalable broadcast systems.”



Key Components of the SSE Design
1. The "Event Stream" Format
The server doesn't send JSON alone; it sends a specific text format that the browser's EventSource API understands:

event: The type of message (e.g., "priceUpdate" or "systemAlert").

data: The actual payload (usually a JSON string).

id: A unique marker so the client can resume exactly where it left off if the Wi-Fi blips.

retry: Tells the browser how many milliseconds to wait before trying to reconnect if the line cuts.

2. Unidirectional Efficiency
Because data only flows Server -> Client, the browser doesn't have to send headers or "Ask" for data anymore. This saves massive amounts of bandwidth compared to Polling.

3. Native Reconnection
If the server crashes or the user goes into a tunnel, the browser automatically tries to reconnect. You don't need to write setInterval logic to fix a broken connection.