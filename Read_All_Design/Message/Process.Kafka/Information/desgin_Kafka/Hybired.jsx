                ┌────────────────────┐
                │   API / Services   │
                └─────────┬──────────┘
                          │
                          ▼
                ┌────────────────────┐
                │       KAFKA        │
                │   (Event Stream)   │
                └─────────┬──────────┘
                          │
                          ▼
            ┌────────────────────────────┐
            │ Kafka Consumer (Bridge)    │
            │ (Event → Job Translator)   │
            └─────────┬──────────────────┘
                      │
                      ▼
                ┌──────────────┐
                │   BullMQ     │
                │ (Redis Queue)│
                └─────┬────────┘
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
   Worker A       Worker B       Worker C
 (Email)        (Payment)      (Notification)