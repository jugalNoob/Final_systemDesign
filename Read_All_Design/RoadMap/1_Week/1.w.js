Example:

User
 ↓
Load Balancer
 ↓
Node.js Server
 ↓
Database

Then understand:

Users
  ↓
Load Balancer
  ↓
┌──────────┬──────────┬──────────┐
│ Node #1  │ Node #2  │ Node #3  │
└──────────┴──────────┴──────────┘
       ↓
     Redis
       ↓
   Database