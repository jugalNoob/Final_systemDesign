Yes. This is exactly how Kafka is commonly used in microservices.

Suppose a user signs up.

                    User Signup
                         │
                         ▼
                     Producer
                         │
                         ▼
                  Topic: user-signup
                         │
          ┌──────────────┴──────────────┐
          ▼                             ▼
     Partition 0                   Partition 1
          │                             │
          └──────────────┬──────────────┘
                         │
     ┌───────────────────┼────────────────────┐
     ▼                   ▼                    ▼
Consumer Group       Consumer Group      Consumer Group
email-service      notification-service   database-service
     │                   │                    │
     ▼                   ▼                    ▼
Send Email         Send Notification     Save to MongoDB
What happens?

The producer sends one message:

{
  "userId": 101,
  "email": "jugal@example.com",
  "name": "Jugal"
}

Kafka stores this message once in the topic.

Now there are 3 different consumer groups:

email-service → reads the message → sends a welcome email.
notification-service → reads the same message → sends a push notification.
database-service → reads the same message → stores the user in MongoDB.
Does Kafka send the message three times?

No.

Kafka stores the message only once.

Broker

Topic: user-signup

Partition 0

Offset 0 → User Signup

Each consumer group reads the same stored message independently.

Broker
      │
      ├────────► email-service
      │
      ├────────► notification-service
      │
      └────────► database-service

Each group has its own offset:

__consumer_offsets

email-service
Offset = 1

notification-service
Offset = 1

database-service
Offset = 1
Simple example

Think of a newspaper:

The broker is the newspaper printing press.
The newspaper is printed once.
One copy goes to Alice, one to Bob, and one to Charlie.
Everyone reads the same news, but independently.

Similarly:

Broker stores the message once.
Email service reads it.
Notification service reads it.
Database service reads it.

All three receive the same message because they belong to different consumer groups. This is one of Kafka's most powerful features for building event-driven systems.