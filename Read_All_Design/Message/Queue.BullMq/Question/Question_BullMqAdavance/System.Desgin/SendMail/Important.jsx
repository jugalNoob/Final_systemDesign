                    ┌─────────────┐
                    │   Clients   │
                    └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  Node API   │
                    └──────┬──────┘
                           │
                   queue.add(email)
                           │
                           ▼
              ┌─────────────────────────┐
              │      Redis / BullMQ     │
              │                         │
              │   OTP Queue             │
              │   Marketing Queue       │
              └──────────┬──────────────┘
                         │
         ┌───────────────┴────────────────┐
         │                                │
         ▼                                ▼

 ┌─────────────────┐          ┌─────────────────┐
 │   OTP Workers   │          │ Marketing Worker│
 └────────┬────────┘          └────────┬────────┘
          │                             │
          │ concurrency:10              │ concurrency:10
          │                             │
          ▼                             ▼

  ┌──────────────┐              ┌──────────────┐
  │  Worker-1    │              │  Worker-1    │
  │  Worker-2    │              │  Worker-2    │
  │  Worker-3    │              │  Worker-3    │
  │  Worker-4    │              │  Worker-4    │
  │  Worker-5    │              │  Worker-5    │
  └──────┬───────┘              └──────┬───────┘
         │                             │
         └─────────────┬───────────────┘
                       │
                       ▼
             ┌─────────────────┐
             │  SMTP Provider  │
             │ (SES/SendGrid)  │
             └─────────────────┘



             Capacity
OTP Queue

5 Workers
×
10 Concurrency
=
50 Emails Processing

Marketing Queue

5 Workers
×
10 Concurrency
=
50 Emails Processing

Total:

100 Active Email Jobs
BullMQ Job Lifecycle
queue.add()
     │
     ▼
 ┌─────────┐
 │ Waiting │
 └────┬────┘
      │
      ▼
 ┌─────────┐
 │ Active  │
 └────┬────┘
      │
      ├──────────────► Completed ✅
      │
      ├──────────────► Failed ❌
      │
      └──────────────► Stalled ⚠
                             │
                             ▼
                          Waiting
Worker Crash Recovery
Job-101
   │
   ▼
Worker-A
   │
   ▼
Active
   │
   ▼
Worker Crash ❌
   │
   ▼
Lock Expired
   │
   ▼
Stalled
   │
   ▼
Waiting
   │
   ▼
Worker-B
   │
   ▼
Completed ✅

This is a typical BullMQ architecture that can handle large email volumes while keeping OTP emails fast and isolated from marketing traffic.