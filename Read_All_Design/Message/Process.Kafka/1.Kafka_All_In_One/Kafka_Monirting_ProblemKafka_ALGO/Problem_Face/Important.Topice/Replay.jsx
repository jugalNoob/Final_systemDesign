Replay

Replay means:

Reading old Kafka messages again.

Example:

Offsets:
0
1
2
3
4
5

You can say:

"Replay from offset 2"

Then Kafka sends:

2 → 5 again

Useful for:

fixing bugs
rebuilding cache
training analytics
restoring systems