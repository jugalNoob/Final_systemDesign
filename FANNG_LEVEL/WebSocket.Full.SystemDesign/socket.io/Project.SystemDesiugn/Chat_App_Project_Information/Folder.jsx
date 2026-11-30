Create resume bullets


chat-app/
│
├─ client/                  # React / Frontend code
│   ├─ components/
│   ├─ pages/
│   ├─ utils/
│   └─ encryption/           # Signal protocol, E2E encryption
│
├─ server/
│   ├─ cluster/              # Node.js cluster startup
│   │   └─ index.js
│   │
│   ├─ config/               # DB, Redis, Kafka configs
│   │   ├─ db.js
│   │   ├─ redis.js
│   │   └─ kafka.js
│   │
│   ├─ controllers/          # Request handlers
│   │   ├─ chatController.js
│   │   ├─ userController.js
│   │   └─ authController.js
│   │
│   ├─ middlewares/          # Middleware layer
│   │   ├─ idempotency.js      # Idempotency algorithm
│   │   ├─ rateLimiter.js      # Token bucket / sliding window
│   │   └─ proxyJwtAuth.js
│   │
│   ├─ services/             # Business logic
│   │   ├─ messageService.js   # Ordering, fan-out, LWW
│   │   ├─ presenceService.js  # Heartbeat TTL
│   │   ├─ paginationService.js# Cursor-based pagination
│   │   └─ deliveryService.js  # Kafka integration
│   │
│   ├─ sockets/              # WebSocket handlers
│   │   └─ chatSocket.js
│   │
│   ├─ utils/                # Helper functions
│   │   ├─ crypto.js          # Encryption, hashing
│   │   ├─ lamportClock.js    # Logical clock
│   │   └─ idGenerator.js     # UUID, shortId
│   │
│   ├─ models/               # MongoDB / Mongoose
│   │   ├─ User.js
│   │   ├─ ChatMessage.js
│   │   └─ Idempotency.js
│   │
│   ├─ proxy/                # Reverse / forward proxy
│   │   └─ index.js
│   │
│   ├─ app.js                # Main express app
│   └─ server.js             # Start cluster
│
├─ scripts/                  # Scripts: Kafka setup, DB init
│
└─ README.md


✅ Explanation:

middlewares/ → algorithms that run before business logic (idempotency, rate limiting)

services/ → core algorithms (ordering, presence, pagination, delivery)

sockets/ → WebSocket handling for real-time messages

config/ → Redis, Kafka, DB connections (shared across workers)

client/encryption/ → Signal protocol, E2E crypto logic

proxy/ → Reverse/Forward proxy implementation

This structure clearly separates algorithms, business logic, and infrastructure, which is great for scaling, maintainability, and future interviews.
