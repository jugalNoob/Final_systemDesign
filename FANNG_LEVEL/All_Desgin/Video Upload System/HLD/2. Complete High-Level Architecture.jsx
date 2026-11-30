2. Complete High-Level Architecture
Client
   ↓
API Gateway
   ↓
Upload Service
   ↓
Pre-Signed URL
   ↓
Object Storage (S3)
   ↓
Kafka Event
   ↓
Video Processing Workers
   ├── Transcoding
   ├── Thumbnail
   ├── Moderation
   └── Metadata Extraction
   ↓
Video Metadata DB
   ↓
CDN
   ↓
Users Stream Video