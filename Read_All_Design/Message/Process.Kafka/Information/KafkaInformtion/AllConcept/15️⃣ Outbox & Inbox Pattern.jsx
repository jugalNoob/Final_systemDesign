15️⃣ Outbox & Inbox Pattern


15️⃣ Outbox & Inbox Pattern

Outbox: Store events in DB during a transaction → Kafka reads and publishes reliably.

Inbox: Consumer stores processed events → prevents duplicates.

Interview tip: “These patterns are vital for guaranteeing consistency between DB and Kafka.”

