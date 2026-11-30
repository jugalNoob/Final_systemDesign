. Normal MongoDB save
const user = await User.create({
    name: "Jugal",
    email: "jugal@gmail.com"
});

MongoDB does:

Application
    ↓
MongoDB
    ↓
Save user
    ↓
Success ✅

If the save succeeds → data is stored.

If it fails → that operation fails.

For one document / one independent
 operation, this is usually 
 the right approach.


2. MongoDB transaction

A transaction is useful when 
you have multiple database operations
 that must all succeed together.

Example:

Create Order
      +
Decrease Product Stock
      +
Create Payment Record

You don't want this situation:

Order created       ✅
Stock decreased     ✅
Payment failed      ❌

Now your database is inconsistent.

Instead, use a transaction:

const session = await mongoose.startSession();

try {
    session.startTransaction();

    await Order.create(
        [{ userId, productId }],
        { session }
    );

    await Product.updateOne(
        { _id: productId },
        { $inc: { stock: -1 } },
        { session }
    );

    await Payment.create(
        [{ userId, amount }],
        { session }
    );

    await session.commitTransaction();

} catch (error) {

    await session.abortTransaction();

} finally {
    session.endSession();
}

Now MongoDB behaves like:

Transaction starts
       ↓
Create Order       ✅
       ↓
Decrease Stock     ✅
       ↓
Create Payment     ❌
       ↓
ROLLBACK
       ↓
Order is removed
Stock goes back

So the whole transaction becomes:

ALL SUCCESS → save everything

or

ANY FAILURE → undo everything