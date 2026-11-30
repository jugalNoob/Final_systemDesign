Since you already know simple rebalancing, let's move one level deeper.

First: What is Rebalancing?

Suppose:

Topic: Orders
4 Partitions

P0
P1
P2
P3

Consumers:

Consumer A
Consumer B

Kafka assigns:

Consumer A -> P0, P1

Consumer B -> P2, P3

Now a new consumer joins:

Consumer C

Kafka must redistribute partitions:

Consumer A -> P0

Consumer B -> P1

Consumer C -> P2, P3

This redistribution is called Rebalancing.



:::::::  -------------------------------------:::

:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

Problem with Old Rebalancing (Eager Rebalance)

Old Kafka behavior:

When a rebalance starts:

Consumer A -> STOP
Consumer B -> STOP
Consumer C -> STOP

Everyone stops consuming.

Then Kafka reassigns partitions.

Remove all assignments
      ↓
Calculate again
      ↓
Assign again

Example:

Before

A -> P0,P1
B -> P2,P3

Rebalance

A -> nothing
B -> nothing
C -> nothing

After

A -> P0
B -> P1
C -> P2,P3
Problem

During rebalance:

No Consumer Working

Lag increases.

This is called:

Eager Rebalance

Because Kafka eagerly revokes everything first.#



:::::::::::::::::::::::::::::::::::::::::


Cooperative Rebalance

Newer Kafka introduced:

Cooperative Rebalancing

Instead of stopping everyone:

Before
A -> P0,P1
B -> P2,P3

New consumer joins:

C joins

Kafka only moves necessary partitions.

A keeps P0
B keeps P2,P3

Move only P1 to C

Result:

A -> P0
B -> P2,P3
C -> P1

Most consumers continue working.

Benefit
Less Downtime
Less Lag
Smoother Rebalance


::::::::::::::::::::::::::::::::::::::::::::

::::::::::::::::::::::::::::::::::::::::

Sticky Assignment

Now another problem.

Suppose:

A -> P0,P1
B -> P2,P3

Consumer C joins.

Bad assignment:

A -> P2
B -> P0
C -> P1,P3

Everything moved around.

This causes:

Extra Network Traffic
Extra Cache Misses
Extra Rebalancing Cost


::::::::::::::::::::::::::::::::::::::::::::::::::::::::




Sticky Assignment Solution

Kafka tries to keep partitions where they already are.

Before:

A -> P0,P1
B -> P2,P3

After C joins:

A -> P0
B -> P2
C -> P1,P3

Only minimal movement.

Kafka tries to be:

Sticky

Meaning:

Keep existing assignments if possible


:::::::::::::::::::::::::::::::::::::::::::::::::


Real Production Example

Imagine:

100 Partitions
20 Consumers

A new consumer joins.

Eager
100 partitions revoked
100 partitions reassigned

Huge pause.

Cooperative + Sticky
Move only 5-10 partitions

Most consumers keep running.

Much better for:

Kafka Streams
High-throughput systems
Large consumer groups
Startup Interview Answer

Rebalancing occurs when consumers join, leave, or partitions change. Eager rebalancing stops all consumers and reassigns all partitions, causing temporary downtime. Cooperative rebalancing moves only the partitions that need to change, reducing disruption. Sticky assignment tries to keep partitions on the same consumers to minimize movement and improve performance.



