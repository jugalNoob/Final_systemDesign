4. Complete Read/Write Flow
WRITE FLOW
User
 ↓
API Gateway
 ↓
URL Service
 ↓
Generate Short Code
 ↓
Save in DB
 ↓
Return Short URL


READ FLOW
User clicks short URL
       ↓
Load Balancer
       ↓
URL Redirect Service
       ↓
Redis Cache
       ↓
Database
       ↓
301 Redirect