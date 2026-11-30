Client
  │
  │ Request = 1 MB
  ↓
Server
  │
  │ Response = 5 MB
  ↓
Client

Total data transferred:

1 MB + 5 MB = 6 MB

So this request used approximately 6 MB of network data.

For many requests

If:

1 request = 6 MB
1,000 requests

Then:

6 MB × 1,000
= 6,000 MB
≈ 6 GB

So your server/network transferred about 6 GB of data.

Remember
Latency    → How long client ↔ server takes

Throughput → How many requests/data operations per second

Bandwidth  → How much data can move per second

So when you're asking “client and server complete communication, how many MB were transferred?”, you're talking about data transferred / network usage.