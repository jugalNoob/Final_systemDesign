9. Two-Phase Commit (2PC)
Why needed

Atomic transaction across services

Step-by-step
Phase 1: Prepare
Coordinator asks all nodes: “can you commit?”
Nodes reply YES/NO
Phase 2: Commit
If all YES → commit
If any NO → rollback
Where used
Banking systems
Distributed SQL systems
Payment gateways
In your project

👉 Payment + order + inventory system