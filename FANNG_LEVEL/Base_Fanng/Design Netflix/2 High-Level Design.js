🏗️ Step 2: High-Level Design
Client → Load Balancer → API Server
                         ↓
        -------------------------------
        | DB (metadata)              |
        | Object Storage (videos)    |
        | Encoding Service          |
        -------------------------------
                         ↓
                      CDN
