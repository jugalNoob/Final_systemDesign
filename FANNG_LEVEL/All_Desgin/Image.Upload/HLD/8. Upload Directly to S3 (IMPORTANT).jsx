8. Upload Directly to S3 (IMPORTANT)

Big companies avoid:

Client → Backend → S3

Because backend bandwidth becomes expensive.

Instead use:

Pre-Signed URL

Flow:

Client asks backend for upload URL
        ↓
Backend generates signed URL
        ↓
Client uploads directly to S3

Architecture:

Client
   ↓
Backend generates signed URL
   ↓
Client → S3 directly

Huge scalability improvement.