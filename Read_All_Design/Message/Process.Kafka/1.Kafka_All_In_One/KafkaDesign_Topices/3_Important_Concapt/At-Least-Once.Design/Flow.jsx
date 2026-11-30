                  Client
                     │
                     ▼
                Node.js API
                     │
                     ▼
          Kafka Producer
      idempotent = false
      acks = -1 (all)
      retries = 5
                     │
                     ▼
         Kafka Cluster (Replicated)
      Leader + ISR Followers
                     │
        ACK only after ALL replicas
        have successfully written
                     │
                     ▼
             Kafka Consumer
                     │
          Process Message
                     │
                     ▼
             MongoDB Insert
                     │
      Write Successful?
          │              │
          │ Yes          │ No
          ▼              ▼
   Commit Kafka     Don't Commit Offset
      Offset              │
          │               │
          └───────────────┘
                  Retry
                     │
                     ▼
             Eventually Stored