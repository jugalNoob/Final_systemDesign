1️⃣ What is Schema Registry?

A Schema Registry is a centralized service that stores schemas for Kafka messages.

A schema defines the structure and data types of messages.

Usually, Avro, JSON Schema, or Protobuf formats are used.

The registry ensures producers and consumers agree on the data structure.

Why you need it:

Validation – producer cannot send invalid messages.

Backward/Forward compatibility – you can change message structure without breaking consumers.

Documentation – all topics’ schemas are centralized.


2️⃣ How It Works

Producer -> Validates against Schema Registry -> Kafka Topic -> Consumer -> Validates against Schema Registry


1:: Producer requests a schema ID from the registry and attaches it to the message.

2:: Kafka stores the message + schema ID.

3:: Consumer reads the message, fetches the schema using the ID, and deserializes it.

4:: Key point: Schema Registry decouples message structure from message data.


3️⃣ Using Schema Registry in Node.js

You need Kafka + Schema Registry client (like @kafkajs/confluent-schema-registry).

Install:

npm install @kafkajs/confluent-schema-registry


Example Schema (JSON Schema .jsx or .avsc):


4️⃣ Key Concepts

| Concept                 | Meaning/Use                                   |
| ----------------------- | --------------------------------------------- |
| **Schema**              | Defines the structure of messages             |
| **Registry**            | Central service to store & manage schemas     |
| **Encode/Decode**       | Converts JSON/Avro/Protobuf to Kafka binary   |
| **Schema ID**           | Unique identifier for schema in Kafka message |
| **Compatibility Rules** | Ensure updates don’t break consumers          |

✅ Benefits:

Avoid “broken consumers” due to message changes.

Easy schema evolution (add new fields without breaking old consumers).

Automatic validation of messages at runtime.




