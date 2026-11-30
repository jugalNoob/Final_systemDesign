What is Event?

An event means:

Something happened

Examples:

user_signed_up
payment_completed
order_created
product_deleted
Kafka Event Flow
Producer creates event
        ↓
Kafka Topic stores event
        ↓
Consumers react to event
Example
Event: user_signed_up

Consumers:

Email Service → send welcome email
Analytics → track signup
Notification → push notification

One event triggers many systems.

That is event-driven architecture.


