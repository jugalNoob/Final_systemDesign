1️⃣ Define what you know

RPS = 500 requests per second → your system should process 500 jobs per second.

Concurrency = how many jobs a worker can process simultaneously.

Job processing time = time it takes to complete one job (important for calculation).

✅ We need job processing time. Let’s assume:

Job processing time = 200ms (0.2 seconds)

2️⃣ Formula for concurrency

Number of jobs a worker can process per second:


Throughput per worker=job processing time (s)concurrency​

Rewriting for concurrency:

concurrency=RPS×job processing time (s)

3️⃣ Plug in numbers

RPS = 500

Job time = 0.2s

concurrency=500×0.2=100

✅ So each worker needs concurrency = 100 to handle 500 jobs/sec if one worker.




4️⃣ Consider rate limiter

If you also use rate limiter, make sure:

limiter: {
  max: 500,        // max jobs per second
  duration: 1000   // 1 second
}


This ensures the worker doesn’t exceed 500 jobs/sec.

If concurrency is higher than necessary, limiter will control the flow.

5️⃣ Scaling with multiple workers

Sometimes one worker can’t handle all jobs due to CPU/memory limits.

You can split across multiple workers:

Worker concurrency=number of workersRPS×job time​

Example: 2 workers → concurrency per worker = 100 ÷ 2 = 50


| Metric             | Value                                      |
| ------------------ | ------------------------------------------ |
| RPS                | 500 jobs/sec                               |
| Job time           | 0.2s per job                               |
| Needed concurrency | 100 per worker (single worker)             |
| Multiple workers   | Concurrency per worker = 100 ÷ num_workers |
| Limiter            | max = 500, duration = 1000ms               |


7️⃣ Interview tip

Always ask: “What is the average job processing time?”

Concurrency depends on job duration, RPS, and worker capacity.

Rate limiter + concurrency → ensures stable throughput without overloading Redis or downstream services.





3️⃣ How it works

5 workers × 100 concurrency each = 500 jobs processed in parallel (distributed evenly).

Rate limiter ensures each worker only processes 100 jobs/sec, total = 5 × 100 = 500 RPS.

Safe scaling → If job takes slightly longer, workers don’t overload Redis or email API.

4️⃣ Diagram for interview
          ┌─────────────┐
          │ Client/API  │
          │  500 RPS    │
          └─────┬───────┘
                │
                ▼
          ┌─────────────┐
          │  Redis Queue │
          │ 'emailQueue' │
          └─────┬───────┘
                │ Jobs distributed
 ┌───────┬──────┼───────┬───────┐
 ▼       ▼      ▼       ▼       ▼
Worker1 Worker2 Worker3 Worker4 Worker5
concurrency 100 each, rate 100/sec
 ▼       ▼      ▼       ▼       ▼
Email Service (sending jobs)

✅ Key points to mention in interview

5 workers, 100 concurrency each → total 500 jobs/sec

Limiter ensures stability → 100 jobs/sec per worker

Scaling horizontally with multiple workers prevents one Node.js process from overloading

Redis queue distributes jobs safely among workers

This design handles spikes reliably and keeps RPS consistent