Good question 👍 let’s break it simply.

You wrote:

100000 / 60s = 1,666.66

🧠 What Does This Mean?

It means:

If you have 100,000 requests in 60 seconds,
then per second you are handling:

≈ 1,667 requests per second


This is called:

👉 RPS (Requests Per Second)

📊 Why We Calculate This?

In system design, we convert:

Requests per minute → Requests per second


Because servers are measured in per second performance.

🔥 Example

If your API receives:

100,000 requests per minute


Divide by 60:

100000 / 60 = 1666 RPS


That means:

Your system must handle ~1,667 users every second.

That is high traffic 🔥

🏗 What Is PRA? (Probably You Mean RPS)

Maybe you meant:

RPS → Requests Per Second

RPM → Requests Per Minute

In system design we use:

QPS (Queries Per Second)

RPS (Requests Per Second)

TPS (Transactions Per Second)

🎯 Why This Is Important?

If your system must handle:

1,667 RPS


You need:

Load balancer

Multiple Node workers

Redis caching

Optimized DB queries

Horizontal scaling

🧠 Quick Example For You

If 1 Node server handles:

300 RPS


Then to handle 1,667 RPS:

1667 / 300 ≈ 6 servers


So you need around 6 instances.

That’s how system design thinking works.

🚀 Simple Summary
100,000 per minute
= 1,667 per second
= Required system capacity


That number tells you:

👉 How much traffic your backend must survive.