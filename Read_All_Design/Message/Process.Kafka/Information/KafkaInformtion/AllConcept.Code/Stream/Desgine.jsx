                 ┌───────────────────┐
                 │   Producer App    │
                 │ Sends raw messages│
                 └─────────┬─────────┘
                           │
                           ▼
                 ┌───────────────────┐
                 │   Kafka Topic     │
                 │  "signUp_user"    │
                 │  Partitions 0..2  │
                 └─────────┬─────────┘
                           │
                           ▼
                 ┌───────────────────────────┐
                 │   Kafka Streams App       │
                 │  "streamProcessor.js"     │
                 │                           │
                 │  1️⃣ mapJSONConvenience    │
                 │  2️⃣ filter(msg => msg.email)  │
                 │  3️⃣ map(msg => normalized & enriched) │
                 └─────────┬─────────────────┘
                           │
         ┌─────────────────┴─────────────────┐
         │                                   │
         ▼                                   ▼
┌─────────────────────┐           ┌─────────────────────┐
│ Valid messages      │           │ Invalid messages    │
│ e.g., {email, name} │           │ e.g., {name only}  │
└─────────┬───────────┘           └─────────┬───────────┘
          │                                 │
          ▼                                 ▼
┌───────────────────────────┐      ┌───────────────────────────┐
│ Sink Topic (Processed)    │      │ Filtered out / DLQ        │
│ "signUp_user_processed"   │      │ (Optional DLQ topic)      │
└─────────┬─────────────────┘      └───────────────────────────┘
          │
          ▼
┌───────────────────────────┐
│ Consumer App              │
│ Reads processed messages  │
│ e.g., logs or saves to DB│
└───────────────────────────┘
