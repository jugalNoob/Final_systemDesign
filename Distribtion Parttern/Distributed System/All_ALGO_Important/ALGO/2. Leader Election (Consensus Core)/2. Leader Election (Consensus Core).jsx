2. Leader Election (Consensus Core)
Why needed

You need ONE leader:

Kafka controller
MongoDB primary
Kubernetes master
Step-by-step (simplified Raft idea)
All nodes start as followers
If no heartbeat → nodes become candidates
Candidate requests votes
Majority votes wins
Winner becomes leader
Leader sends heartbeat
Where used
Kafka broker leader election
MongoDB replica set primary
Kubernetes control plane
ZooKeeper systems
In your project

👉 Kafka partition leader broker
👉 MongoDB primary node for writes