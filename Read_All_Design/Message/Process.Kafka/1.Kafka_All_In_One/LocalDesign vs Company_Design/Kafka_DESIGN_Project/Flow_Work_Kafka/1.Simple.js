Producer
    │
    │ 1. Send message
    ▼
Kafka Broker
    │
    │ 2. Store message in a Topic (on disk)
    ▼
Consumer
    │
    │ 3. Read message
    ▼
Process the message


Step 1: Producer

The producer sends a message to a Kafka topic.

await producer.send({
  topic: "orders",
  messages: [
    { value: JSON.stringify({ id: 1, product: "Laptop" }) }
  ]
});

The producer's job is only to send the message.



Step 2: Kafka Broker

The broker receives the message and stores it.

Topic: orders

Offset 0 -> { id: 1, product: "Laptop" }
Offset 1 -> { id: 2, product: "Phone" }
Offset 2 -> { id: 3, product: "Watch" }

Kafka stores messages on disk until the retention period expires.



Step 3: Consumer

The consumer reads messages from the topic.

await consumer.run({
  eachMessage: async ({ message }) => {
    console.log(message.value.toString());
  }
});

Output:

{ "id": 1, "product": "Laptop" }



Client
   │
   ▼
Producer
   │
   ▼
Kafka Broker
   │
   ├── Store Message
   │
   ▼
Consumer
   │
   ▼
Database / Email / Notification / AI Worker