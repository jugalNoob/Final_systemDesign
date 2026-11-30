                    ┌────────────────────┐
                    │       USER         │
                    │ Upload Image/File  │
                    └─────────┬──────────┘
                              │
                              ▼
                  ┌──────────────────────┐
                  │         CDN          │
                  │ Cloudflare/CloudFront│
                  └─────────┬────────────┘
                            │
                            ▼
               ┌──────────────────────────┐
               │      LOAD BALANCER       │
               │ Nginx / HAProxy / ALB    │
               └──────────┬───────────────┘
                          │
          ┌───────────────┼────────────────┐
          │               │                │
          ▼               ▼                ▼
   ┌──────────┐    ┌──────────┐    ┌──────────┐
   │ Node API │    │ Node API │    │ Node API │
   │ Server 1 │    │ Server 2 │    │ Server 3 │
   └────┬─────┘    └────┬─────┘    └────┬─────┘
        │               │               │
        └───────────────┼───────────────┘
                        │
                        ▼
          ┌──────────────────────────┐
          │   AUTH + RATE LIMITER    │
          │ JWT + Redis Counter      │
          └──────────┬───────────────┘
                     │
                     ▼
        ┌──────────────────────────────┐
        │ Generate PRE-SIGNED URL      │
        │ Backend gives secure URL     │
        └────────────┬─────────────────┘
                     │
                     ▼
      ┌──────────────────────────────────┐
      │ CLIENT DIRECTLY UPLOADS TO S3   │
      │ (Object Storage)                │
      └────────────┬────────────────────┘
                   │
                   ▼
        ┌────────────────────────────┐
        │ OBJECT STORAGE             │
        │ Amazon S3 / GCS            │
        └────────────┬───────────────┘
                     │
                     ▼
         ┌──────────────────────────┐
         │ Save Metadata in MongoDB │
         │ imageURL, size, userId   │
         └────────────┬─────────────┘
                      │
                      ▼
          ┌─────────────────────────┐
          │ Publish Event to Kafka  │
          │ IMAGE_UPLOADED          │
          └───────────┬─────────────┘
                      │
      ┌───────────────┼───────────────────┐
      │               │                   │
      ▼               ▼                   ▼

┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Compression  │ │ Thumbnail    │ │ AI Moderation│
│ Worker       │ │ Worker       │ │ Worker       │
└──────┬───────┘ └──────┬───────┘ └──────┬───────┘
       │                │                │
       ▼                ▼                ▼

 Compress Image    Create Sizes      Detect Spam
 Reduce MB Size    small/medium      Violence/Nudity

       └────────────────┬────────────────┘
                        │
                        ▼
             ┌────────────────────┐
             │   Update MongoDB   │
             │ thumbnail URLs     │
             └─────────┬──────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │ REDIS CACHE          │
            │ Popular Images Cache │
            └─────────┬────────────┘
                      │
                      ▼
             ┌────────────────────┐
             │ CDN Edge Cache     │
             │ Global Fast Access │
             └─────────┬──────────┘
                       │
                       ▼
                 ┌──────────┐
                 │ VIEWERS  │
                 │ See Img  │
                 └──────────┘