⭐ The main idea
Without Outbox
DB → Kafka
     ↑
     ❌ If Kafka fails, event can be lost
With Outbox
DB
├── Message
└── Outbox
      ↓
    Worker
      ↓
    Kafka

The Outbox is like a waiting room.

"I have saved the message. I also saved an instruction saying that this message needs to be sent to Kafka."

Then the worker keeps trying until Kafka receives it.

Interview answer

If they ask:

"Why do you use the Outbox Pattern?"

Say:

The Outbox Pattern solves the problem of saving data in the database and publishing an event to Kafka reliably. We save the business data and the event in the same database transaction. A background worker then reads the Outbox and publishes the event to Kafka. If Kafka is temporarily unavailable, the event remains in the Outbox and can be retried.