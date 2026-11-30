                 ┌───────────────┐
                 │   Client/API  │
                 │   500 RPS     │
                 └───────┬───────┘
                         │
                         ▼
                   ┌───────────────┐
                   │  Redis Queue   │
                   │ 'emailQueue'  │
                   │ Stores jobs,  │
                   │ status, retries│
                   └───────┬───────┘
                           │ Jobs distributed to workers
        ┌───────────┬───────────┬───────────┬───────────┬───────────┐
        ▼           ▼           ▼           ▼           ▼
   ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
   │Worker 1 │ │Worker 2 │ │Worker 3 │ │Worker 4 │ │Worker 5 │
   │Concurrency:100│Concurrency:100│Concurrency:100│Concurrency:100│Concurrency:100│
   │Rate limiter:100/sec each │
   └─────┬─────┘ └─────┬─────┘ └─────┬─────┘ └─────┬─────┘ └─────┬─────┘
         │             │             │             │             │
         ▼             ▼             ▼             ▼             ▼
      ┌───────────────┐
      │ Email Service │
      │  Send Emails  │
      └─────┬─────────┘
            │
    ┌───────┴─────────┐
    │ Job Status       │
    │ Completed / Failed│
    └───────┬─────────┘
            │
 ┌──────────┴──────────┐
 │ Completed Jobs       │
 │ Auto-cleaned (e.g.,  │
 │ older than 1 min)    │
 └──────────┬──────────┘
            │
 ┌──────────┴──────────┐
 │ Dead Letter Queue   │
 │ 'send-welcome-email_DLQ' │
 │ Stores failed jobs │
 └──────────┬──────────┘
            │
 ┌──────────┴──────────┐
 │ DLQ Monitoring      │
 │ Alerts if >10 jobs  │
 └─────────────────────┘
