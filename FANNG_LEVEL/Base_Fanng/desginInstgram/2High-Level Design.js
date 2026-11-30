🏗️ Step 2: High-Level Design
Client → Load Balancer → API Server
                         ↓
        -----------------------------
        | Database (users, posts)  |
        | Cache (Redis)           |
        | Object Storage (images) |
        -----------------------------
                         ↓
                      CDN


👉 Explain:

API handles requests
DB stores users/posts
Redis caches feed
Images stored in object storage
Delivered via CDN (like Cloudflare)