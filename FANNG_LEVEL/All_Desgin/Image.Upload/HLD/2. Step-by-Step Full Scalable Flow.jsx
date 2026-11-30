2. Step-by-Step Full Scalable Flow
STEP 1 — Client Upload

Frontend sends image.

POST /upload
Content-Type: multipart/form-data

Example:

image = cat.png
size = 5MB





STEP 2 — Load Balancer

Traffic goes to:

Nginx
HAProxy
AWS ALB

Purpose:

distribute traffic
prevent server overload
horizontal scaling
User1 → Server1
User2 → Server2
User3 → Server3
STEP 3 — API Gateway

Gateway handles:

authentication
rate limiting
JWT validation
routing

Example:

/upload → Upload Service

/user → User Service

STEP 4 — Upload Service (Node.js)

Now image reaches upload microservice.

Responsibilities:

validate image

virus check

compress image

generate unique filename

upload to storage

Example filename:

IMG_827373737.jpg

Usually UUID used:

uuid() + '.jpg'