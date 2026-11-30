Day 19 — Payment System

Very important.

Understand:

Client
 ↓
Order
 ↓
Payment
 ↓
Payment Gateway
 ↓
Webhook
 ↓
Payment DB

Focus on:

Idempotency.

Example:

POST /payment
Idempotency-Key: abc123

If the request is sent twice, you should not charge the customer twice.