E-commerce
Day 18 — E-commerce

Design:

Client
 ↓
API Gateway
 ↓
 ┌────────┬────────┬────────┐
 User    Product   Order
 Service Service   Service
                    ↓
                 Payment
                    ↓
                 Queue

Learn:

Inventory consistency
Orders
Payment
Idempotency
Transactions
Event-driven architecture