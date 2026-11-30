Yes — exactly. Your understanding is correct.

The RabbitMQ flow is:

APPLICATION
    ↓
PRODUCER
    ↓
EXCHANGE
    ↓
QUEUE
    ↓
CONSUMER / RECEIVER
Step by step
1. Producer creates message
        ↓
2. Producer sends message to Exchange
        ↓
3. Exchange decides where message should go
        ↓
4. Exchange sends/routes message to Queue
        ↓
5. Queue stores the message
        ↓
6. Consumer/Receiver gets message from Queue
        ↓
7. Consumer processes the message
        ↓
8. Consumer sends ACK

For example:

Node.js API
    ↓
Producer
    ↓
Exchange
    ↓
"email-queue"
    ↓
Email Worker
    ↓
Send Email
    ↓
ACK
Very important

Don't think:

Producer → Queue → Consumer

as the normal RabbitMQ mental model.

Think:

Producer → Exchange → Queue → Consumer

The Exchange is the router.

For example:

                  Exchange
                     |
          +----------+----------+
          |                     |
     user.created           order.created
          |                     |
          ↓                     ↓
     User Queue            Order Queue
          |                     |
          ↓                     ↓
     User Worker           Order Worker

So yes, your understanding is:

Producer → Exchange → Queue → Consumer/Receiver ✅