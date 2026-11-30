🧠 3. Distributed Transactions
Topics:
2PC (Two-Phase Commit)
3PC
Saga Pattern

👉 Problem:
How to keep multiple services consistent?

👉 Solution:

2PC → strong consistency but slow
Saga → eventual consistency (used in microservices)

👉 Real use case:
Order service + payment service + inventory service