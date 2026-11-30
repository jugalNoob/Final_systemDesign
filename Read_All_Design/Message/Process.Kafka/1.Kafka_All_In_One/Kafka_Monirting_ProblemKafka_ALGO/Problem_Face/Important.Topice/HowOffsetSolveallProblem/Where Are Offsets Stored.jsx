Where Are Offsets Stored?

Modern Kafka stores consumer offsets in an internal topic:

__consumer_offsets

Kafka automatically manages this.

Example:

Consumer Group: payment-service

Last Offset = 5000

Stored in:

__consumer_offsets
When Is Offset Updated?

Usually after successful processing.

Read Message
     |
Process Message
     |
Save to DB
     |
Commit Offset

Example:

await saveToMongo(message);

commitOffset();

This means:

Message successfully processed.