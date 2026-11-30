1️⃣ What is DLQ (Dead Letter Queue)?

A DLQ is a special Kafka topic where you send 
messages that cannot be processed.


:: Messages may fail due to:

Invalid JSON or schema mismatch

Business logic errors

Temporary downstream failures

Instead of crashing your consumer or losing the message, you move it to DLQ for later inspection.


:: Benefits:

Prevents the consumer from stopping on bad messages.

Allows retrying or manual inspection later.

Makes your system more resilient.

