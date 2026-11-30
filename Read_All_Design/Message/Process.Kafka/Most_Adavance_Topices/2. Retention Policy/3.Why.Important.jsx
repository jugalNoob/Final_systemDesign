Why Retention Is Important
Recovery

Database crashed.

MongoDB ❌

Kafka still has messages.

Offsets 0-100000

Replay them.

Kafka -> Consumer -> MongoDB

Database rebuilt.

Audit Logs

Example:

Payment Events

Keep for:

30 Days

Engineers can inspect old transactions.

Event Sourcing

Some companies keep:

90 Days
180 Days
365 Days

to replay historical events.