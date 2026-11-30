Interview Questions


Q1. Can one consumer
 read multiple partitions?

Yes.

Example

Consumer A

P0
P1
P2


Q2. Can one partition be read by two

 consumers in the same consumer group?


No.

P0

Consumer A ✅


Consumer B ❌


Q3. If there are more partitions than consumers?

Example

5 Partitions

3 Consumers

Some consumers receive multiple partitions.

Consumer A

P0
P1

Consumer B

P2
P3

Consumer C

P4
Q4. If there are more consumers than partitions?

Example

3 Partitions

5 Consumers

Assignment

Consumer A -> P0

Consumer B -> P1

Consumer C -> P2

Consumer D -> Idle

Consumer E -> Idle

The extra consumers remain idle until more partitions become available.


