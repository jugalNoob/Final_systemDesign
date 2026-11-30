Yes — if you mean 120,000 requests per minute (RPM) and your server successfully handles them at 2,000 requests per second, then your calculation is correct.

120,000 requests / 60 seconds
= 2,000 requests/second

So:

Throughput = 2,000 RPS

But check one important thing

If your test says:

Total requests = 120,000
Duration       = 60 seconds
Successful     = 120,000

Then:

Throughput = 120,000 ÷ 60
           = 2,000 RPS

That's your measured throughput.

Don't confuse it with latency

Suppose your test gives:

Throughput = 2,000 RPS
Average latency = 80 ms

This means:

2,000 requests → handled every second

Each individual request → takes ~80 ms

So your project can be described as:

"The API was load-tested at 120K requests per minute, achieving approximately 2,000 requests per second throughput."

One more thing: if you're putting this on your resume, make sure 120K RPM is the actual tested load and 2K RPS is the successfully completed throughput, not just the target you configured in the load-testing tool.