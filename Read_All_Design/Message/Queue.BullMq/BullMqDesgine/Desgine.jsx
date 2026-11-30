PRODUCER PHASE               QUEUE (Redis)                CONSUMER PHASE
    +----------------+          +------------------+         +--------------------+
    |                |          |   [ BullMQ ]     |         |                    |
    |  HTTP SERVER   |          |  (Redis Backed)  |         |   WORKER PROCESS   |
    |                |          |                  |         |                    |
    | +------------+ |  Add     | +--------------+ | Pickup  | +----------------+ |
    | | Create     | |  Job     | | Job 5        | | Job     | | Process Data   | |
    | | User Form  |----------->| | Job 4        | |-------->| | (Validation,   | |
    | +------------+ |          | | Job 3        | |         | |  Hashing, etc) | |
    +-------+--------+          | | Job 2        | |         +---------+--------+
            |                   | | Job 1 (Next) | |                   |
            |                   | +--------------+ |                   |
            |                   +------------------+                   | 
            |                                                          |
            |                                                +---------v--------+
            |                                                |                  |
            |           STAY UPDATED / WEBHOOKS              |    DATABASE      |
            +------------------------------------------------|     (SQL/NoSQL)  |
                     (Optional: UI Update via DB)            |                  |
                                                             +------------------+