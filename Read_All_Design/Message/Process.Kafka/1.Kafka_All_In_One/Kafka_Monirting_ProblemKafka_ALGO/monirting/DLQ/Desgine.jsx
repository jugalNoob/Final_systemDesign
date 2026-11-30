2️⃣ How DLQ Works in Kafka
          Kafka Topic (signUp_user)
                     │
Consumer reads message │
  ┌───────────────┐  │
  │  Consumer     │──┘
  └───────────────┘
      │
      │ if message fails
      ▼
  ┌───────────────┐
  │ DLQ Topic     │  (signUp_user_DLQ)
  └───────────────┘


The DLQ is just another Kafka topic.

Usually, we name it: <original-topic>_DLQ