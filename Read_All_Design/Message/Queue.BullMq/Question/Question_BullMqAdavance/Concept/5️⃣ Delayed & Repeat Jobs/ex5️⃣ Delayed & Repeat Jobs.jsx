Complete Scheduler Architecture
                 Scheduler
                      │
      ┌───────────────┼───────────────┐
      │               │               │
      ▼               ▼               ▼

 Delayed Job    Repeat Job      Cron Job
      │               │               │
      ▼               ▼               ▼
   WAITING        WAITING        WAITING
      │               │               │
      ▼               ▼               ▼
    Worker         Worker         Worker
      │               │               │
      ▼               ▼               ▼
 COMPLETED      COMPLETED      COMPLETED


Backend Interview Scenario

Suppose you're building an e-commerce platform:


Order Placed
    │
    ├── Send Email Immediately
    │
    ├── Send Reminder After 30 Minutes
    │      (Delayed Job)
    │
    ├── Generate Sales Report Daily
    │      (Cron Job)
    │
    ├── Refresh Cache Every 5 Minutes
    │      (Repeatable Job)
    │
    └── Delete Old Logs Nightly
           (Cleanup Job)
Interview Question

Q: Why use BullMQ Scheduler instead of setTimeout() or node-cron?

Answer:

setTimeout:
❌ Lost if server restarts
❌ Not distributed

node-cron:
❌ Runs only on one server
❌ No retry mechanism

BullMQ:
✅ Persistent in Redis
✅ Retries
✅ Distributed
✅ Scalable
✅ Survives restarts
✅ Monitoring support

For interviews, remember this progression:

Queue
 ↓
Worker
 ↓
Job Lifecycle
 ↓
Retries & Backoff
 ↓
Delayed Jobs
 ↓
Repeatable Jobs
 ↓
Cron Jobs
 ↓
Scheduler
 ↓
Monitoring


This is another very important BullMQ interview topic because many real-world systems need scheduled execution.

5️⃣ Delayed & Repeat Jobs
Scheduler
 ├── Delayed Jobs
 ├── Repeatable Jobs
 ├── Cron Jobs
 └── Cleanup Jobs



1. Delayed Jobs

Execute a job in the future.

Example
await queue.add(
  "sendReminder",
  {
    userId: 1
  },
  {
    delay: 60000 // 1 minute
  }
);

Flow:

DELAYED
   ↓
WAITING
   ↓
ACTIVE
   ↓
COMPLETED

Real-world uses

OTP Reminder

Payment Reminder

Email Reminder

Order Follow-up

Notification after X minutes


Example:

User abandons cart

Wait 30 minutes

Send discount email


2. Repeatable Jobs

Run repeatedly at a fixed interval.

Example
await queue.add(


  "generateReport",

  {},
  {
    repeat: {
      every: 60000
    }
  }
);

Meaning:

Every 60 seconds

Flow:

Run
 ↓
Wait
 ↓
Run
 ↓
Wait
 ↓
Run
Real-world uses
Generate Reports
Sync Data
Update Cache
Health Checks
Metrics Collection

Example:

Every 5 minutes

Refresh Redis Cache


3. Cron Jobs

Run using cron expressions.

Example
await queue.add(
  "dailyReport",
  {},
  {
    repeat: {
      pattern: "0 0 * * *"
    }
  }
);

Meaning:

Every day at midnight

Common cron patterns:

0 * * * *        Every hour
0 0 * * *        Every day
0 0 * * 0        Every Sunday
*/5 * * * *      Every 5 minutes


Real-world uses

Daily Reports

Database Backup

Invoice Generation

Analytics Processing

Example:

12:00 AM

Generate sales report

Email admin

4. Cleanup Jobs

Remove old data automatically.

Example
await queue.add(
  "cleanupLogs",
  {},
  {
    repeat: {
      pattern: "0 2 * * *"
    }
  }
);

Meaning:

Run every day at 2 AM

Worker:

const worker = new Worker(
  "cleanupLogs",
  async () => {
    console.log("Deleting old logs...");
  }
);

Real-world uses

Delete Old Logs

Delete Expired Sessions

Delete Temporary Files

Archive Records

Clear Cache