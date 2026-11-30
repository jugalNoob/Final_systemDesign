5. Why Images NOT Stored in Database

Bad practice:

MongoDB → huge binary image

Problems:

database becomes massive
slow backup
RAM usage huge
slow query performance

Instead:

Store Images in Object Storage

Examples:

Amazon S3
Cloudinary
Google Cloud Storage
Cloudflare