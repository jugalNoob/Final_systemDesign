⚠️ Failure + Retry Handling (VERY IMPORTANT)
[Step 2: Payment]
        │
        ├── success → Step 3
        │
        └── fail
             │
     ┌───────▼────────┐
     │ Retry Strategy │  (exponential backoff)
     └───────┬────────┘
             │
       max retries reached
             │
             ▼
     ┌──────────────────┐
     │ Dead Letter Queue│
     └──────────────────┘