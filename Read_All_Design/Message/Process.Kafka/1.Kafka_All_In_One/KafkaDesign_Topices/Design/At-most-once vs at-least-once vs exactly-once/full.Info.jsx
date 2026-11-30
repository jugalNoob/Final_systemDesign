1. At-Most-Once
May lose messages
No duplicates

Used when:

losing some data is acceptable
speed is more important

Examples:

analytics events
logs
metrics
monitoring

Example:

page_view event lost

Usually acceptable.

So companies rarely use 
this for important business logic.


2. At-Least-Once (MOST COMMON)
No message loss
BUT duplicates possible

This is the industry standard.

Most companies use:

Kafka retries
consumer retries
idempotency

Examples:

orders
payments
notifications
inventory
user events

Because:

losing data is worse than duplicate

Duplicates can be handled.

Lost business data is dangerous.

Real Company Pattern

Usually companies implement:

At-Least-Once
+
Idempotent Consumers

This becomes practical exactly-once behavior.

3. Exactly-Once
No loss
No duplicates

Used for:

banking
payment systems
financial transactions
trading
accounting
wallet balances

Because duplicates can cost money.

But Important Reality

True exactly-once is:

complex
expensive
slower
harder to maintain

So companies avoid full EOS unless truly necessary.

What Big Companies Usually Do

Most backend architectures:

Kafka At-Least-Once
+
Outbox Pattern
+
Idempotency

Examples:

Uber
Netflix
Amazon
Swiggy
Zomato
Flipkart

This gives:

high reliability
high scalability
practical exactly-once behavior

without huge complexity.

Real Recommendation

| System                | Best Choice                             |
| --------------------- | --------------------------------------- |
| Logs/analytics        | At-most-once                            |
| General microservices | At-least-once                           |
| Payments/banking      | Exactly-once or idempotent architecture |
Interview Answer

If interviewer asks:

"Which delivery guarantee is mostly used in companies?"

Best answer:

Most companies use At-Least-Once delivery with idempotent consumers and outbox patterns because preventing data loss is more important than avoiding duplicates.