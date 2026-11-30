Yes — your understanding is basically correct, with one important detail.

Latency = time taken for communication

For a normal API:

Client
  │
  │ Request
  ▼
Server
  │
  │ Processing
  ▼
Server
  │
  │ Response
  ▼
Client

The time from:

Client sends request
        ↓
Client receives response

is commonly called request/response latency or round-trip time (RTT).

Example

Suppose:

Client → Server       20 ms
Server processing     30 ms
Server → Client       20 ms
──────────────────────────
Total                 70 ms

So the client experiences approximately:

70 ms latency.

Important distinction

Latency generally means the delay between an action and its result.

For networking:

Latency
= communication delay

RTT specifically means:

Client → Server → Client

So if someone says:

"Our API latency is 100 ms"

they often mean the end-to-end request-to-response time is around 100 ms.

Latency vs throughput

This is important for system design:

Latency   = How FAST is one request?

Throughput = How MANY requests can we handle?

Example:

API A:
Latency = 50 ms
Throughput = 1,000 requests/sec

API B:
Latency = 200 ms
Throughput = 100,000 requests/sec

API B can process far more requests overall, even though an individual request takes longer.