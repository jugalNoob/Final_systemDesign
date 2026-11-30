      ┌──────────────────────┐
      │  Node.js Producer    │
      │  sendUserSignup()    │
      └─────────┬───────────┘
                │
                ▼
       ┌─────────────────────┐
       │ Schema Registry      │
       │ - Check schema       │
       │ - Register schema ID │
       │ - Validate message   │
       └─────────┬───────────┘
                 │ Encoded message + schema ID
                 ▼
           ┌───────────────┐
           │ Kafka Topic   │
           │ 'signUp_user' │
           │ 3 Partitions  │
           └─────┬─────┬───┘
                 │     │
         ┌───────▼─┐ ┌─▼─────────┐
         │ Partition│ │ Partition │
         │    0    │ │     1     │
         └─────────┘ └───────────┘
                 │
                 ▼
      ┌─────────────────────────────┐
      │ Node.js Consumer            │
      │ initConsumer()              │
      │ eachMessage()               │
      └─────────┬───────────────────┘
                │
                ▼
       ┌─────────────────────┐
       │ Schema Registry      │
       │ - Fetch schema by ID │
       │ - Decode message     │
       └─────────┬───────────┘
                 │
                 ▼
           ┌───────────────┐
           │ Processed      │
           │ message data   │
           └───────────────┘



           ✅ How to read this flow:

Producer prepares a message (e.g., { email, name }) and sends it to Schema Registry first.

Schema Registry validates the message against the schema and returns a Schema ID.

Producer sends encoded message + schema ID to Kafka Topic.

Kafka stores it in partitions.

Consumer receives the message and sends the encoded value + schema ID to Schema Registry.

Schema Registry decodes the message back to JSON/Avro/Protobuf.

Consumer now has a validated, structured message to process.


Key Points:

Schema Registry ensures message consistency between producers and consumers.

Schema ID in Kafka message links the message to its schema.

Allows backward/forward compatibility, making production systems safer.

