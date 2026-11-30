🧠 What Interviewer Will Ask Seeing This

If you show this project, they’ll ask:

Why do you have both inbox and outbox?

Why separate producer folders?

How does OutBox.Process differ from Producer?

Where is retry logic?

Where is monitoring?

How do you scale this?

You must be ready.

🔥 Architecture Explanation You Should Be Able To Say

If interviewer says:

Explain your project in 60 seconds.

You should say:

This is an event-driven signup system.
The API writes user and outbox event inside MongoDB transaction.
A background outbox processor publishes events to Kafka.
Consumer processes events with at-least-once guarantee.
Inbox pattern ensures idempotency.
Failed messages are routed to DLQ.

That answer = strong backend signal.