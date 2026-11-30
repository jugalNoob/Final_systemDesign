🟢 Basic questions
What is a MongoDB transaction?
A transaction groups multiple database operations so they either all succeed or all get rolled back.
Why do we need transactions?
When multiple related operations must stay consistent.
Example: order creation + stock reduction + payment.
What is commitTransaction()?
Makes all transaction changes permanent.
What is abortTransaction()?
Rolls back the transaction when something fails.
What is a MongoDB session?
A session provides the context in which a transaction runs.
🟡 Common practical questions
When would you NOT use a transaction?

Example:

await User.create({
    name: "Jugal"
});

One independent operation → transaction usually isn't necessary.

Explain a transaction with an order example.
Create Order
     ↓
Decrease Stock
     ↓
Create Payment
     ↓
All successful?
   /       \
 YES       NO
 ↓          ↓
COMMIT     ABORT
What happens if the second operation fails?

Example:

Create Order       ✅
Update Stock       ❌
Create Payment     ❌

Answer:

The transaction is aborted, so the successful operation inside that transaction is rolled back.

Why not use transactions for every MongoDB operation?

Because transactions add overhead and complexity. If operations are independent, a normal MongoDB operation is usually simpler and more efficient.

🔴 Advanced interview questions
What are ACID properties?
A → Atomicity
C → Consistency
I → Isolation
D → Durability

Very common interview question.

What is the difference between a transaction and an atomic operation?

MongoDB writes to a single document are atomic.

For example:

await User.updateOne(
    { _id: id },
    { $inc: { balance: -100 } }
);

You may not need a transaction for a single-document operation.

A transaction is useful when coordinating multiple operations/documents.

Can MongoDB transactions work across multiple collections?

Yes.

users
  ↓
orders
  ↓
payments

They can participate in the same transaction, provided the deployment supports transactions.

What is the difference between session and transaction?

Simple answer:

Session
   ↓
context

Transaction
   ↓
group of operations inside that context

The session is passed to the MongoDB operations:

await Order.create(
    [order],
    { session }
);
⭐ Very common interview scenario

Interviewer:

User has ₹1,000. They transfer ₹500 to another user. How would you design it?

You should think:

Start Transaction
       ↓
User A: -500
       ↓
User B: +500
       ↓
Both successful?
   ↓          ↓
 COMMIT      ABORT

Because you cannot allow:

A: -500 ✅
B: +500 ❌

Otherwise money disappears.

Most important questions to prepare

If you're preparing for a backend interview, focus especially on:

1. What is a transaction?
2. Why do we need it?
3. commit vs abort
4. Session vs transaction
5. ACID properties
6. When should you use/not use transactions?
7. Real-world order/payment example
8. Single-document atomicity vs multi-document transaction

Atomicity simply means:

An operation happens completely, or it doesn't happen at all.

Think: "all or nothing."

1. Single-document atomicity

MongoDB operations on one document are atomic.

Example:

await User.updateOne(
    { _id: 1 },
    { $inc: { balance: -500 } }
);

MongoDB changes the document:

Before:
balance = 1000

       ↓ update

After:
balance = 500

The update is either:

SUCCESS → balance = 500 ✅
FAILURE → balance = 1000 ✅

It won't leave the same document half-updated.

2. Multi-document transaction

Now imagine two different documents:

User A
balance = 1000

User B
balance = 500

You transfer ₹500:

User A → -500
User B → +500

You need both operations to succeed.

Start Transaction
       ↓
A -500
       ↓
B +500
       ↓
   Both OK?
    /    \
  YES     NO
   ↓       ↓
COMMIT   ABORT
   ↓       ↓
Save     Undo
both     everything

This is multi-document atomicity.

Easy difference
	Single document	Multi-document
Data	1 document	Multiple documents
Atomicity	Built into MongoDB operation	Use transaction
Example	Update user's balance	Transfer money between users
Failure	Operation doesn't partially update document	All transaction operations rollback
Remember this
Atomicity = ALL OR NOTHING

Single document: MongoDB gives you atomicity automatically.

Multiple documents: Use a transaction when you need all related changes to succeed or all to be undone.