Read Flow (Login / Search / Dashboard)

Use Cache-Aside Pattern.

Client
  │
  ▼
API
  │
  ▼
Redis
  │
  ├── Hit
  │      │
  │      ▼
  │   Return
  │
  └── Miss
         │
         ▼
      MongoDB
         │
         ▼
      Redis
         │
         ▼
      Return

Code:

const cache = await redis.get(key);

if(cache){
   return JSON.parse(cache);
}

const data = await User.findById(id);

await redis.set(
  key,
  JSON.stringify(data),
  { EX: 3600 }
);

return data;
Background Cache Refresh

Instead of waiting for cache expiry:

Cron Job
     │
     ▼
MongoDB
     │
     ▼
Redis Update

Example:

every 5 min

Refresh hot users.

Benefits:

Lower DB load
Better response time
ZADD for Sorting

Example leaderboard.

ZADD leaderboard
 100 user1
 200 user2
 300 user3

Get top users:

ZREVRANGE leaderboard 0 9

Result:

user3
user2
user1

Real-world uses:

Trending posts
Top products
Most active users
Ranking systems