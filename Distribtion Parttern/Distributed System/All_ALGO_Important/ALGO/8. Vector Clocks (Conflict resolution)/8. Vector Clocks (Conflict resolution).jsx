8. Vector Clocks (Conflict resolution)
Why needed

When two nodes update same data separately.

Step-by-step

Each node keeps version count
Update increases counter
Compare versions
Detect conflict
Merge or choose latest


Where used

DynamoDB
Riak DB
Event sourcing systems
In your project

👉 Offline sync apps
👉 Event-driven systems
👉 Distributed carts (e-commerce)