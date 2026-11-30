Reliability

Offsets make system reliable because Kafka knows:

what was processed
what failed
where to continue

Without offsets:

❌ messages can be skipped
❌ duplicate processing increases
❌ crash recovery becomes difficult