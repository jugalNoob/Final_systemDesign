🔥 1. Consensus Algorithms (Core of Distributed Systems)
Topics:
Raft
Paxos
Leader Election
Why it matters:

When multiple servers must agree on one truth (e.g., database leader), consensus is required.

👉 Used in:

Apache Kafka (controller election)
etcd
ZooKeeper

👉 Real example:
If leader crashes → new leader must be elected without data loss.