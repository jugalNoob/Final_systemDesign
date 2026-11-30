If you mean simple design/flow for normal MongoDB vs transaction, use this:

Normal MongoDB
Request
   ↓
Controller
   ↓
MongoDB
   ↓
Create / Update
   ↓
Success ✅

Example:

await User.create({
    name: "Jugal",
    email: "jugal@gmail.com"
});
Transaction design

Use it when multiple operations are connected:

Request
   ↓
Controller
   ↓
Start Transaction
   ↓
┌─────────────────────┐
│ Create Order        │
│ Update Stock        │
│ Create Payment      │
└─────────────────────┘
   ↓
All successful?
   ↓
 YES → COMMIT ✅
 NO  → ROLLBACK ❌
Very simple difference
Normal:
A → save → done

Transaction:
A → B → C
     ↓
all good → save all
anything fails → undo all

So for a simple user signup, normal MongoDB create() is usually enough.
For order + stock + payment, transaction makes sense.