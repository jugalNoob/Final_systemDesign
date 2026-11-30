1. The problem without idempotency

Imagine a user clicks:

💳 Pay ₹1,000

Client sends:

POST /payment

Server receives it:

Create payment ₹1,000

But the network is slow.

The client doesn't receive the response:

Client → Server
         ↓
       Payment created ✅
         ↓
Response ❌ lost

The user thinks:

"Maybe payment didn't work."

So they click again:

POST /payment

Server creates another payment:

Payment #1 → ₹1,000 ✅
Payment #2 → ₹1,000 ✅

😨 User has been charged twice.

2. Idempotency solves this

The client creates an Idempotency Key:

idempotency-key: abc123

First request:

POST /payment

Idempotency-Key: abc123

{
   "amount": 1000
}

Server:

abc123 → Payment created

Then response gets lost.

User/client retries:

POST /payment

Idempotency-Key: abc123

{
   "amount": 1000
}

Server checks:

Have I already processed abc123?

Database/Redis says:

YES

So server doesn't create another payment.

Instead:

Return previous result
Payment #1 → ₹1,000
Payment #2 → ❌ NOT CREATED


4. Why is this useful for users?

Because users can accidentally do the same action multiple times.

Examples:

💳 Payment
🛒 Place order
🎟️ Book ticket
📦 Create shipment
📝 Submit application
📧 Send important request

For example:

User clicks "Place Order"

Click 1 → POST /orders
Click 2 → POST /orders
Click 3 → POST /orders

Without idempotency:

3 clicks
 ↓
3 orders ❌

With idempotency:

3 clicks
 ↓
same Idempotency-Key
 ↓
1 order ✅
5. Important: Idempotency Key

Think of the key as a unique request ID.

Request:

Idempotency-Key: 7f8a9c

The server remembers:

7f8a9c → Order #123

If the same request comes again:

7f8a9c

Server says:

"I already processed this."

6. Redis example

Since you already use Redis, you can implement it like this:

Client
  ↓
POST /order
Idempotency-Key: ABC123
  ↓
Node.js
  ↓
Redis
  ↓
EXISTS ABC123?

If NO:

Process order
     ↓
Create MongoDB order
     ↓
Redis:
ABC123 → order result
     ↓
Response

If YES:

Redis:
ABC123 → existing result
     ↓
Return existing result
7. Why use Redis?

Redis is very fast.

For example:

const key = `idempotency:${idempotencyKey}`;

const existing = await redis.get(key);

if (existing) {
    return res.json(JSON.parse(existing));
}

Then after successfully processing:

await redis.set(
    key,
    JSON.stringify(result),
    "EX",
    3600
);

Now the server remembers the request for 1 hour.

8. But there is an important problem

Don't do this:

Check Redis
   ↓
Not found
   ↓
Create order

without protecting against two requests arriving at exactly the same time.

For example:

Request A ──→ Check ──→ Not found
Request B ──→ Check ──→ Not found

Request A → Create order
Request B → Create order

You can still get duplicates.

For production systems, you need an atomic mechanism such as:

SET key value NX

or a database unique constraint / transaction, depending on the design.

9. Idempotency vs MongoDB unique

These are different.

MongoDB unique

Prevents duplicate values.

email: "abc@gmail.com"

User 1 → abc@gmail.com ✅
User 2 → abc@gmail.com ❌
Idempotency

Prevents duplicate processing of the same request.

Idempotency-Key: ABC123

Request 1 → Create order ✅
Request 2 → Same request → Don't create again
Request 3 → Same request → Don't create again

Remember:

MongoDB Unique
     ↓
"Can this value be duplicated?"


Idempotency
     ↓
"Was this exact operation already processed?"
10. Is POST always non-idempotent?

Normally, POST is not inherently idempotent.

Example:

POST /orders

Every request could create another order:

POST → Order 1
POST → Order 2
POST → Order 3

But you can design your POST endpoint to be idempotent using an idempotency key.

Meanwhile, HTTP methods like:

GET
PUT
DELETE

are defined as idempotent by HTTP semantics, although the server still has to implement them correctly.

The easiest definition to remember

Idempotency protects against duplicate effects when the same request is retried.

Think:

User clicks Pay
      ↓
Network problem
      ↓
Client retries
      ↓
Same Idempotency-Key
      ↓
Server recognizes it
      ↓
No second payment
      ↓
Return original result ✅

For your Node.js + Redis + MongoDB projects, idempotency keys are especially useful for payment, order, signup, booking, and other POST APIs where duplicate operations would be harmful.