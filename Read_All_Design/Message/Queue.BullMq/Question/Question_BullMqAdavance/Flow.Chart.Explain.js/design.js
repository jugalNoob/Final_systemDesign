        CLIENT
           │
           ▼
     Node.js API
           │
           ▼
      PRODUCER
           │
     add(job)
           │
           ▼
        BULLMQ
           │
           ▼
         REDIS
   (stores jobs/data)
           │
           ▼
        WORKER
           │
    process(job)
           │
   ┌───────┴────────┐
   ▼                ▼
SUCCESS           FAILED
   │                │
COMPLETED         RETRY