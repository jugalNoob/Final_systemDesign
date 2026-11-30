MongoDB CDC

MongoDB has a built-in feature called Change Streams.

You do not need Debezium for basic MongoDB CDC.

MongoDB watches collections and emits events.

Example

Collection:

products

Document:

{
  _id: 1,
  name: "iPhone",
  price: 1000
}
Watch Changes

Node.js:

const changeStream =
  db.collection("products").watch();

changeStream.on("change", (change) => {
  console.log(change);
});

Now MongoDB listens for:

Insert
Update
Delete
Insert Example

Someone inserts:

await Product.create({
  name: "Laptop",
  price: 50000
});

Change Stream receives:

{
  operationType: "insert",
  fullDocument: {
    name: "Laptop",
    price: 50000
  }
}
Send to Kafka
changeStream.on("change", async (change) => {
  await producer.send({
    topic: "product-events",
    messages: [
      {
        value: JSON.stringify(change)
      }
    ]
  });
});

Flow:

MongoDB
    |
Change Stream
    |
Kafka
Real Production Example

Suppose Instagram-like posts.

User creates post:

{
  userId: 1,
  text: "Hello"
}

Stored in MongoDB.

Change Stream detects:

INSERT

Kafka event:

{
  "operation": "insert",
  "collection": "posts"
}

Consumers:

Feed Service
Search Service
Analytics Service

receive the event.

Startup-Level Reality

For most startups:

Node.js
Kafka
MongoDB
Redis

You usually use:

Outbox Pattern

more often than CDC because:

Easier to control
Easier debugging
Better event guarantees

Example:

await session.withTransaction(async () => {
  await Order.create(order);

  await Outbox.create({
    event: "ORDER_CREATED",
    payload: order
  });
});

Then:

Outbox Worker
      |
Kafka
When to Use CDC

Use CDC when:

✅ Existing database already has lots of data
✅ Need real-time analytics
✅ Need search synchronization
✅ Need multiple downstream consumers
✅ Cannot modify application code easily

When Not to Use CDC

For a new startup project:

Node.js
MongoDB
Kafka
Redis

Usually prefer:

Outbox Pattern

For interviews, if asked:

"How would you send database changes to Kafka?"

A strong answer is:

Option 1: Outbox Pattern (most common in microservices)
Option 2: CDC using MongoDB Change Streams or Debezium

That shows you understand both approaches and when to use each.