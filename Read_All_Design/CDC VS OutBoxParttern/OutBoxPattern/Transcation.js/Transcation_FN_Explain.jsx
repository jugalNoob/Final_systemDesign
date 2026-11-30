Yes. Let's understand only the transaction part, very simply.

Your code:

const session = await mongoose.startSession();

try {
    session.startTransaction();

    // database operations...

    await session.commitTransaction();

} catch (error) {

    await session.abortTransaction();

} finally {
    session.endSession();
}
1. startSession()
const session = await mongoose.startSession();

Creates a MongoDB session.

Think:

Session = container
          ↓
          holds your transaction
          ↓
          Order + Stock + Payment
2. startTransaction()
session.startTransaction();

This says:

"Start a transaction. The following database
 operations belong to one group."

START TRANSACTION
       ↓
   Operation 1
       ↓
   Operation 2
       ↓
   Operation 3

At this point, the changes are part of the 
transaction and are not finally committed yet.

3. commitTransaction()
await session.commitTransaction();

This says:

"Everything succeeded. Make all changes permanent."

Order ✅
Stock ✅
Payment ✅

      ↓

COMMIT

      ↓

Everything saved ✅
4. abortTransaction()
await session.abortTransaction();

This says:

"Something failed. Cancel the transaction."

Example:

Order     ✅
Stock     ✅
Payment   ❌
           ↓
        ABORT
           ↓
Order     ❌ undone
Stock     ❌ undone
Payment   ❌ not saved

So abortTransaction() is basically rollback.

5. endSession()
session.endSession();

The transaction/session work is finished, so MongoDB session is closed.

The whole transaction in one picture
startSession()
      ↓
startTransaction()
      ↓
┌───────────────────┐
│ Operation 1       │
│ Operation 2       │
│ Operation 3       │
└───────────────────┘
      ↓
   Everything OK?
    ↙         ↘
  YES          NO
   ↓            ↓
 COMMIT       ABORT
   ↓            ↓
 SAVE ALL    UNDO ALL
      \        /
       ↓      ↓
      endSession()

Remember just 4 words:

START → DO → COMMIT
             ↓
           failure
             ↓
           ABORT

That is the core idea of a MongoDB transaction.