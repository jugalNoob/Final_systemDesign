User

↓

POST /signup

↓

Redis Idempotency
(No duplicate request)

↓

MongoDB Transaction

Insert User

+

Insert Outbox

↓

Commit

↓

Outbox Worker

↓

Kafka Producer

acks=-1

idempotent=true

↓

Kafka Topic

↓

Kafka Consumer

↓

Inbox Pattern

↓

Business Update

↓

SSE

↓

Client Success