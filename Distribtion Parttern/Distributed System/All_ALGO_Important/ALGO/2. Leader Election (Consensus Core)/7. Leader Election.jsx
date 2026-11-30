⚙️ 7. Leader Election (Simple Node Simulation)
📌 Used in:
Kafka controller
MongoDB primary node
✅ Pattern (simplified)
class Node {
  constructor(id) {
    this.id = id;
    this.isLeader = false;
  }
}

function electLeader(nodes) {
  const leader = nodes.sort((a, b) => b.id - a.id)[0];
  leader.isLeader = true;

  return leader;
}
