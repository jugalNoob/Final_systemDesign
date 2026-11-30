🟡 Pattern B (your NEW system = OUTBOX pattern)
API → DB (User saved)
      ↓
   Outbox event (only metadata)
      ↓
   Kafka
      ↓
   Consumer

🔥 KEY ANSWER TO YOUR QUESTION

“email/password is not flowing through Kafka, so how is it scalable?”

✔ Answer:

Because Kafka is NOT used to carry raw user data anymore

It is used to carry EVENTS, not sensitive data.