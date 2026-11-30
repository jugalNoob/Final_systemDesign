Bandwidth = how much data can move at one time

Think of a road 🚗.

Small road
🚗 🚗

Only a few cars can travel at the same time.

Large highway
🚗 🚗 🚗 🚗 🚗 🚗 🚗 🚗

Many cars can travel at the same time.

In networking:

Bandwidth = maximum amount of data that can be transferred per unit of time.

Usually measured in:

Mbps = Megabits per second
Gbps = Gigabits per second
Example

Suppose your server has:

Bandwidth = 100 Mbps

It means the network connection 
can transfer up to roughly 100
 megabits of data per second under
  ideal conditions.

Bandwidth vs latency

This is important:

Bandwidth = HOW MUCH data can move

Latency = HOW LONG data takes to travel

Imagine a water pipe:

                    Water
                       ↓
Small pipe ───────────────→
         Low bandwidth


Large pipe ════════════════→
         High bandwidth

But the length of the pipe affects how long water takes to reach the other end — that's similar to latency.

Simple example

Your API:

1 request = 1 MB
1,000 requests/sec

Data being transferred:

1 MB × 1,000
= 1,000 MB/sec
≈ 1 GB/sec

So your network needs roughly 1 GB/s of bandwidth just for that traffic (ignoring protocol overhead).

Remember these 3
Latency
↓
How fast one request responds


Throughput
↓
How much work the server handles per second


Bandwidth
↓
How much data the network can transfer per second

Very simple analogy:

🚗 Bandwidth = number of lanes
⏱️ Latency = travel time
📦 Throughput = amount of traffic actually delivered per second