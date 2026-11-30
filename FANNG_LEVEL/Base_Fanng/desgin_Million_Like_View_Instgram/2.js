Add Cache (First Upgrade)


⚡ Step 2: Add Cache (First Upgrade)
Client → API → Redis → Database


👉 Now:

Redis handles fast reads/writes
DB is used less
Example: Like count

Instead of DB:

post:likes:101 → 1,000,000


👉 Stored in Redis (fast)
