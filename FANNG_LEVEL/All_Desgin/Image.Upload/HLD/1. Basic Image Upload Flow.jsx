1. Basic Image Upload Flow

User uploads image from frontend.

Client
   ↓
API Gateway / Load Balancer
   ↓
Node.js Upload Service
   ↓
Object Storage (S3)
   ↓
Database Metadata Save
   ↓
CDN
   ↓
Users View Image