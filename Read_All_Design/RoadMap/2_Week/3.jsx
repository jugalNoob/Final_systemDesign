Day 10: Redis Advanced

Study:

Redis strings
Hash
List
Set
Sorted Set
Pub/Sub
Streams
Distributed locks
Rate limiting

Architecture:

API Servers
    ↓
  Redis
 ┌──┴───────┐
Cache    Rate Limit
          │
       Lock