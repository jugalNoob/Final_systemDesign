Yes. Throughput applies to GET, POST, PUT, PATCH, DELETE — basically any operation your system handles.

For example, your Node.js API:

GET     → 5,000 requests/sec
POST    → 2,000 requests/sec
PUT     → 1,000 requests/sec
PATCH   → 1,500 requests/sec
DELETE  → 500 requests/sec

Each can have its own throughput.

Easy example

Suppose your server receives:

1 second

GET   = 5,000
POST  = 2,000
PATCH = 1,000

Total:

5,000 + 2,000 + 1,000
= 8,000 requests/sec

So the system's total API throughput is 8,000 requests/sec (assuming those requests are all successfully handled).

But one important thing

Throughput is not limited to HTTP requests.

It can measure many types of work:

HTTP API       → requests/sec
Kafka          → messages/sec
Database       → operations/sec
Redis          → operations/sec
File system    → MB/sec
Payment system → transactions/sec

So remember:

Throughput = how much work a system can successfully process per unit of time.

And:

Latency = how long one piece of work takes.