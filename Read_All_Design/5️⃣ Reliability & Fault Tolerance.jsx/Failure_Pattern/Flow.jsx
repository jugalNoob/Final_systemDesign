                    BACKEND FAILURE
                          │
        ┌─────────────────┼──────────────────┐
        ↓                 ↓                  ↓
   Temporary          Service down       Server shutdown
    failure               │                  │
        │                 │                  │
      Retry         Circuit Breaker    Graceful Shutdown
        │
        ↓
Exponential Backoff
        +
      Jitter