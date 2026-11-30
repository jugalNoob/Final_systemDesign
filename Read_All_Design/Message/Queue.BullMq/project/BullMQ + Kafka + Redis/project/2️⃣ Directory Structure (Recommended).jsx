2️⃣ Directory Structure (Recommended)
project/
├─ index.js           # Starts the workflow
├─ queues/
│   ├─ validateQueue.js
│   ├─ paymentQueue.js
│   └─ emailQueue.js
├─ workers/
│   ├─ validateWorker.js
│   ├─ paymentWorker.js
│   └─ emailWorker.js
└─ kafka/
    └─ producer.js
