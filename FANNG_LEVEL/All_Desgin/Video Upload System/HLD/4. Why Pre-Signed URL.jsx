4. Why Pre-Signed URL?

BAD:

Client → Backend → S3

Backend bandwidth huge.

GOOD:

Client → S3 directly

Benefits:

lower infra cost
massive scalability
less backend load