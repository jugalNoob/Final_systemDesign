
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
