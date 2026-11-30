What happens?
1. MySQL receives INSERT
        ↓
2. MySQL stores the row in users table
        ↓
3. MySQL also writes the change to BINLOG
        ↓
4. Debezium reads the BINLOG
        ↓
5. Debezium creates a CDC event
        ↓
6. Debezium sends that event to KAFKA
        ↓
7. Your Node.js consumer reads from KAFKA
        ↓
8. Consumer gets the user data
        ↓
9. Consumer writes that data into MongoDB

So the data in your consumer comes from Kafka.

And the data in Kafka comes from Debezium.

And Debezium gets the change from MySQL's binlog.

Very important

Your Node.js consumer is not directly reading MySQL.

It is doing:

Kafka → Node.js Consumer

while Debezium is doing:

MySQL Binlog → Kafka

So the complete flow is:

             INSERT
               ↓
          ┌──────────┐
          │  MySQL   │
          └────┬─────┘
               ↓
            BINLOG
               ↓
          ┌──────────┐
          │ Debezium │
          └────┬─────┘
               ↓
          ┌──────────┐
          │  Kafka   │
          └────┬─────┘
               ↓
       Node.js Consumer
               ↓
          ┌──────────┐
          │ MongoDB  │
          └──────────┘
Example

You insert:

INSERT INTO users
(name, email)
VALUES
('Jugal', 'jugal@gmail.com');

Debezium captures that change and Kafka receives an event similar to:

{
  "op": "c",
  "after": {
    "id": 1,
    "name": "Jugal",
    "email": "jugal@gmail.com"
  }
}

Your consumer receives it:

await consumer.run({
  eachMessage: async ({ message }) => {

    const event = JSON.parse(
      message.value.toString()
    );

    console.log(event);

  }
});

Then your consumer takes:

event.after

which contains:

{
  id: 1,
  name: "Jugal",
  email: "jugal@gmail.com"
}

and puts it into MongoDB:

await users.insertOne({
  userId: event.after.id,
  name: event.after.name,
  email: event.after.email
});

So when you see this in your Node.js terminal:

CDC EVENT:
{
   op: "c",
   after: {
      id: 1,
      name: "Jugal",
      email: "jugal@gmail.com"
   }
}

that data originally came from the MySQL INSERT.

The path is:

MySQL INSERT → Binlog → Debezium → Kafka → Consumer → MongoDB

That's why we call it Change Data Capture: Debezium captures the change you made in MySQL, rather than your Node.js application having to manually send that change to Kafka.