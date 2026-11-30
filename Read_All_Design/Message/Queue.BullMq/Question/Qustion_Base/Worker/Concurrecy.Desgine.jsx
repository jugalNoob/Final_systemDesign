Queue: 50 Email Jobs
───────────────────────────────
Job1  Job2  Job3  ... Job50
       │
       ▼
Worker (Concurrency: 50) → Can pick up 50 jobs at once
───────────────────────────────
But Rate Limiter (Max 10 jobs/sec) controls start rate:
┌───────────────┐
│ Second 1: Jobs 1-10 start │
└───────────────┘
┌───────────────┐
│ Second 2: Jobs 11-20 start │
└───────────────┘
┌───────────────┐
│ Second 3: Jobs 21-30 start │
└───────────────┘
┌───────────────┐
│ Second 4: Jobs 31-40 start │
└───────────────┘
┌───────────────┐
│ Second 5: Jobs 41-50 start │
└───────────────┘


How to explain in an interview:

Concurrency = 50 → The worker is capable of running 50 jobs at the same time.

Rate limiter = 10/sec → Even if concurrency allows 50, only 10 jobs start per second to avoid overloading the email service.

Result → All 50 jobs will be processed in 5 seconds, 10 at a time.

✅ This shows you understand both parallel processing and rate control, which is key in scalable systems.

