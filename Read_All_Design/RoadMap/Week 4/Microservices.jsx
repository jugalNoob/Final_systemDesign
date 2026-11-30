Day 27 — Microservices

Don't just learn "microservices = many services."

Understand when to use:

Monolith

vs

Microservices

Example:

                API Gateway
                     ↓
       ┌─────────────┼─────────────┐
       ↓             ↓             ↓
   User Service  Order Service Payment Service
       ↓             ↓             ↓
      DB            DB            DB

Learn:

Service discovery
API Gateway
Communication
Event-driven architecture
Database-per-service
Distributed transactions
Saga pattern