Payment + Notification System Design

Using Apache Kafka + BullMQ

High-Level Architecture
                         ┌─────────────────────┐
                         │      User App       │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │    API Gateway      │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │   Payment Service   │
                         └──────────┬──────────┘
                                    │
                          Payment Success Event
                                    │
                                    ▼
                   ┌────────────────────────────────┐
                   │             Kafka              │
                   │      payment-success topic     │
                   └────────────────┬───────────────┘
                                    │
                     Kafka Consumer Group
                                    │
                                    ▼
                    ┌─────────────────────────┐
                    │  Notification Service   │
                    └──────────┬──────────────┘
                               │
          ┌────────────────────┼────────────────────┐
          ▼                    ▼                    ▼
 ┌────────────────┐  ┌────────────────┐  ┌────────────────┐
 │  Email Queue   │  │    SMS Queue   │  │ Push Queue     │
 │   (BullMQ)     │  │   (BullMQ)     │  │   (BullMQ)     │
 └───────┬────────┘  └───────┬────────┘  └───────┬────────┘
          │                   │                   │
          ▼                   ▼                   ▼
 ┌────────────────┐  ┌────────────────┐  ┌────────────────┐
 │ Email Workers  │  │   SMS Workers  │  │ Push Workers   │
 └────────────────┘  └────────────────┘  └────────────────┘
Step-by-Step Detailed Flow
1️⃣ User Places Order

User clicks:

Buy Product

Request reaches API.

2️⃣ API Gateway

Gateway routes request to:

Payment Service
3️⃣ Payment Service

Payment service:

validates order
checks inventory
calls payment gateway

Example:

Stripe / Razorpay / PayPal
4️⃣ Payment Success

After successful payment:

status = success

Service publishes Kafka event.

Kafka Event
{
  "event": "payment-success",
  "orderId": 101,
  "userId": 5001,
  "email": "user@gmail.com",
  "phone": "9999999999",
  "amount": 1500
}
Why Kafka Used Here?

Because many systems may need payment event.

Example Kafka Consumers
Analytics Service
Fraud Detection
Inventory Service
Notification Service
Billing Service

Kafka distributes event to all.

5️⃣ Notification Service Consumes Event

Notification service listens to:

payment-success topic

Consumer receives event.

6️⃣ Notification Service Creates BullMQ Jobs

Example:

await emailQueue.add(
  "payment-email",
  {
    email,
    orderId
  },
  {
    priority: 5,
    attempts: 3
  }
);

await smsQueue.add(
  "payment-sms",
  {
    phone,
    orderId
  },
  {
    priority: 1,
    attempts: 5
  }
);
Why BullMQ Used Here?

Because notifications need:


| Feature          | Why Important    |
| ---------------- | ---------------- |
| retries          | SMS API may fail |
| delay            | schedule later   |
| priority         | OTP faster       |
| workers          | scalable         |
| async processing | non-blocking     |



Priority System
SMS OTP → priority 1
Payment Email → priority 5
Marketing Email → priority 10

Smaller number = higher priority.



Advanced Production Features
DLQ (Dead Letter Queue)

After max retry failure:

move job to failed queue
Rate Limiting

Prevents SMS/email spam.

Delayed Jobs

Example:

Send reminder after 1 hour
Final Production Architecture
User
  ↓
API Gateway
  ↓
Payment Service
  ↓
Kafka Event
(payment-success)
  ↓
Notification Service
  ↓
BullMQ Queues
  ↓
------------------------------
|             |              |
Email       SMS           Push
Workers     Workers       Workers





| Feature          | Benefit                       |
| ---------------- | ----------------------------- |
| Kafka            | distributed event streaming   |
| BullMQ           | background processing         |
| Decoupling       | independent services          |
| Retry            | fault tolerance               |
| Priority         | critical notifications faster |
| Workers          | scalability                   |
| Queue isolation  | failure protection            |
| Async processing | fast APIs                     |



Main Interview Explanation

Kafka handles:

event distribution between services

BullMQ handles:

background task execution with retries and priorities