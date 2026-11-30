         ┌──────────────────────┐
                    │      PRODUCER        │
                    │  sends events/data   │
                    └──────────┬───────────┘
                               │
                               ▼
                 ┌────────────────────────────┐
                 │        KAFKA TOPIC         │
                 │        Partition-3         │
                 └────────────────────────────┘

                 Offset 0   →  Login Event
                 Offset 1   →  Payment Event
                 Offset 2   →  Order Event
                 Offset 3   →  Email Event
                 ...
                 Offset 100 →  User Update

                               │
                               ▼

                    ┌──────────────────────┐
                    │       CONSUMER       │
                    │ reads offsets 0-100  │
                    └──────────┬───────────┘
                               │
                               ▼

               ┌─────────────────────────────┐
               │ Kafka stores committed      │
               │ offset = 100               │
               └──────────┬──────────────────┘
                          │
                 Consumer crashes ❌
                          │
                          ▼

               ┌─────────────────────────────┐
               │ Consumer restarts again     │
               └──────────┬──────────────────┘
                          │
                          ▼

               ┌─────────────────────────────┐
               │ Resume from offset = 101    │
               │ (continue remaining data)   │
               └─────────────────────────────┘
Easy Meaning
Offset = checkpoint number

Kafka remembers:

"Consumer already completed work until 100"

So after restart:

start from 101

NOT from beginning again.

Why This Is Powerful
✔ crash recovery
✔ replay old data
✔ distributed systems
✔ reliable processing
✔ no message loss
✔ scalable consumers

This offset mechanism is one of the biggest reasons Apache Kafka is used in large backend architectures.