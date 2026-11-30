🧨 STEP 5 — Broker Crash Simulation

We simulate broker failure using:

Option A: Stop broker manually
docker stop kafka-broker-2

Effect:
Partition leader lost
Kafka triggers leader election
Temporary downtime
What consumer sees:
Error: NOT_LEADER_FOR_PARTITION

🔄 Recovery Behavior

After broker restart:

ISR (in-sync replicas) restored
Leader re-elected
Consumers resume automatically