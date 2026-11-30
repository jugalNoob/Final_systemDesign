1. Background processing
User → API → Queue → Response
                 ↓
               Worker
                 ↓
              Send Email

User doesn't wait for the email.

2. High throughput
10,000 jobs
     ↓
   Queue
     ↓
Worker 1
Worker 2
Worker 3
Worker 4

Multiple workers process jobs.

3. Traffic spike

Normal:

100 jobs/sec

Suddenly:

10,000 jobs/sec

Queue:

10,000
  ↓
QUEUE
  ↓
Workers process gradually

The queue acts as a buffer.

4. Retry

Worker fails:

Job
 ↓
Worker ❌
 ↓
Retry
 ↓
Worker ✅

Useful for email, API calls, payment processing, etc.

5. Scaling

If one worker isn't enough:

Queue
 ↓
Worker 1
Worker 2
Worker 3
Worker 4

You can add more workers.

6. Decoupling

Without a queue:

API → Email Service

API directly depends on email service.

With a queue:

API → Queue → Email Worker

They are more independent.

7. Delayed work

Example:

Signup
 ↓
Queue
 ↓
Send email after 5 minutes

Or:

Order
 ↓
Queue
 ↓
Process tomorrow
The easiest way to remember
MESSAGE SYSTEM
      ↓
 ┌────┴─────────┐
 ↓              ↓
QUEUE          STREAM
 ↓              ↓
BullMQ        Kafka
RabbitMQ

Queue systems:

"Do this work."

Kafka/event streaming:

"Something happened; let interested systems process this event."

So the biggest benefits to remember for interviews are:

Background processing + high throughput + buffering + retry + scaling + reliability + decoupling.