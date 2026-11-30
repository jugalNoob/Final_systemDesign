mportant Rule

Inside one consumer group:

✅ One partition → Only one consumer.
✅ One consumer → Can process many partitions.
❌ Two consumers cannot read the same partition at the sam


Case 1: Topic has 5 partitions (0–4) and 3 consumers

Partitions

P0
P1
P2
P3
P4

Consumers

Consumer A
Consumer B
Consumer C

Kafka distributes partitions approximately equally.

Example

Consumer A
   P0
   P1

Consumer B
   P2
   P3

Consumer C
   P4

Diagram

               Topic Orders

   +----+----+----+----+----+
   | P0 | P1 | P2 | P3 | P4 |
   +----+----+----+----+----+

      |    |     |    |    |
      |    |     |    |    |
      V    V     V    V    V

 Consumer A
   P0
   P1

 Consumer B
   P2
   P3

 Consumer C
   P4
Is this valid?

Yes.

Kafka allows one consumer to own multiple partitions.

Consumer A processes

P0
P1

Consumer B processes

P2
P3

Consumer C processes

P4
Why does Consumer C have only one partition?

Because

5 partitions
3 consumers

5 ÷ 3 = 1 remainder 2

Kafka tries to balance partitions.

So one possible assignment is

2
2
1
Case 2: If topic actually has 6 partitions

Then partitions are

P0
P1
P2
P3
P4
P5

Now your example becomes

Consumer A

P0
P1

Consumer B

P2
P4

Consumer C

P3
P5

or

Consumer A

P0
P1

Consumer B

P2
P3

Consumer C

P4
P5

Kafka decides the exact assignment using its partition assignment strategy (such as Range or Cooperative Sticky), but each partition is assigned to only one consumer within a consumer group.

Important Rule

Inside one consumer group:

✅ One partition → Only one consumer.
✅ One consumer → Can process many partitions.
❌ Two consumers cannot read the same partition at the same time in the same consumer group.

Example

Consumer A
P0
P1

Consumer B
P2
P3

Consumer C
P4

Valid ✅

What happens if Consumer B crashes?

Current assignment

Consumer A
P0
P1

Consumer B
P2
P3

Consumer C
P4

After Consumer B stops

Kafka performs a rebalance.

Possible new assignment

Consumer A
P0
P1
P2

Consumer C
P3
P4

No data is lost (assuming offsets are managed correctly); Kafka simply reassigns the partitions previously owned by Consumer B.