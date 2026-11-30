Here's a clean and clear ASCII Art Design for the Fan-Out Architecture using Kafka + BullMQ + MongoDB + Node.js:
ascii┌──────────────────────┐
                          │   Client / API       │
                          │   (Express/NestJS)   │
                          └──────────┬───────────┘
                                     │
                                     ▼
                        ┌────────────────────────────┐
                        │     Order Service          │
                        │  (Node.js + Mongoose)      │
                        └────────────┬───────────────┘
                                     │
                                     ▼
                        ┌────────────────────────────┐
                        │       MongoDB              │
                        │  (Save Order Document)     │
                        └────────────┬───────────────┘
                                     │
                                     ▼
                        ┌────────────────────────────┐
                        │       Kafka Producer       │
                        │     Publish Event          │
                        │     Topic: order.created   │
                        └────────────┬───────────────┘
                                     │
                                     ▼
                        ┌────────────────────────────┐
                        │                            │
                        │       K A F K A            │   ← Fan-Out Happens Here
                        │     (Message Broker)       │
                        │                            │
                        └────────────┬───────────────┘
                                     │
                ┌────────────────────┼────────────────────┐
                │                    │                    │
                ▼                    ▼                    ▼
   ┌────────────────────┐ ┌────────────────────┐ ┌────────────────────┐
   │ Notification       │ │ Inventory Service  │ │ Analytics Service  │
   │ Consumer           │ │ Consumer           │ │ Consumer           │
   │ (Node.js)          │ │ (Node.js)          │ │ (Node.js)          │
   └──────────┬─────────┘ └──────────┬─────────┘ └──────────┬─────────┘
              │                      │                      │
              ▼                      ▼                      ▼
   ┌────────────────────┐ ┌────────────────────┐ ┌────────────────────┐
   │   BullMQ Queue     │ │   BullMQ Queue     │ │   BullMQ Queue     │
   │ (notifications)    │ │ (inventory-update) │ │ (analytics-log)    │
   └──────────┬─────────┘ └──────────┬─────────┘ └──────────┬─────────┘
              │                      │                      │
              ▼                      ▼                      ▼
   ┌────────────────────┐ ┌────────────────────┐ ┌────────────────────┐
   │   BullMQ Worker    │ │   BullMQ Worker    │ │   BullMQ Worker    │
   │ (Send Email/SMS)   │ │ (Update Stock)     │ │ (Process Analytics)│
   └──────────┬─────────┘ └──────────┬─────────┘ └──────────┬─────────┘
              │                      │                      │
              ▼                      ▼                      ▼
   ┌────────────────────┐ ┌────────────────────┐ ┌────────────────────┐
   │      MongoDB       │ │      MongoDB       │ │      MongoDB       │
   │ (Update Status)    │ │ (Update Inventory) │ │ (Save Metrics)     │
   └────────────────────┘ └────────────────────┘ └────────────────────┘