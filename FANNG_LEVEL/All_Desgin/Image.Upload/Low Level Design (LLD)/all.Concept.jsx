Low Level Design (LLD) — Image Upload System

LLD means:

Classes
Schemas
API Design
Folder Structure
Service Logic
Database Structure
Validation
Code Flow

High Level Design = architecture
Low Level Design = implementation details

1. Simple LLD Architecture
Client
   ↓
Routes
   ↓
Controller
   ↓
Service
   ↓
Repository/DB
   ↓
Storage (S3)
2. Folder Structure (Node.js)
src/
│
├── controllers/
│      upload.controller.js
│
├── services/
│      upload.service.js
│      s3.service.js
│
├── repositories/
│      image.repository.js
│
├── models/
│      image.model.js
│
├── middleware/
│      auth.middleware.js
│      upload.middleware.js
│
├── utils/
│      compressImage.js
│      generateFileName.js
│
├── routes/
│      upload.routes.js
│
└── app.js
3. API Design
Upload API
POST /api/upload

Request:

multipart/form-data

Response:

{
  "success": true,
  "imageUrl": "https://cdn.com/image.jpg"
}
Get Image API
GET /api/image/:id
Delete Image API
DELETE /api/image/:id
4. MongoDB Schema Design
const ImageSchema = new mongoose.Schema({

   userId:{
      type: mongoose.Schema.Types.ObjectId,
      ref:'User'
   },

   imageUrl:{
      type:String
   },

   thumbnailUrl:{
      type:String
   },

   imageSize:{
      type:Number
   },

   format:{
      type:String
   },

   status:{
      type:String,
      enum:['processing','completed']
   }

},{timestamps:true})
Why This Schema?

Store metadata only.

NOT actual image binary.

Good scalability.

5. Route Layer
router.post(
   '/upload',
   authMiddleware,
   uploadMiddleware.single('image'),
   uploadController.uploadImage
)

Responsibilities:

authentication
multer parsing
validation
6. Upload Middleware

Usually uses:

Multer

Example:

const multer = require('multer')

const upload = multer({
   limits:{
      fileSize: 5 * 1024 * 1024
   }
})

Purpose:

Parse multipart/form-data
7. Controller Layer

Controller handles request/response only.

class UploadController {

   async uploadImage(req,res){

      const result = await uploadService.upload(req.file)

      return res.json(result)
   }
}
8. Service Layer (MAIN BUSINESS LOGIC)

Most important layer.

class UploadService {

   async upload(file){

      // validate

      // compress image

      // upload to s3

      // save metadata

      // publish kafka event
   }
}
9. Validation Logic

Check:

jpg
png
webp

Reject:

exe
virus
large file

Example:

if(!allowed.includes(file.mimetype)){
   throw new Error('Invalid File')
}
10. Unique File Name Generator

Very important.

BAD:

cat.jpg

Millions of collisions possible.

GOOD:

const fileName = uuid() + '.jpg'
11. Compression Logic

Before upload:

20MB → 2MB

Libraries:

Sharp

Example:

await sharp(file.buffer)
   .resize(800)
   .jpeg({quality:70})

Benefits:

lower storage
lower bandwidth
faster CDN delivery
12. S3 Upload Service

Separate service.

class S3Service {

   async upload(file){

      return await s3.putObject(params)
   }
}

Responsibilities:

Upload image to object storage
13. Database Repository Layer

Clean architecture.

class ImageRepository {

   async create(data){
      return await ImageModel.create(data)
   }
}

Why repository layer?

Loose coupling
Cleaner testing
Reusable queries
14. Kafka Event Publishing

After upload success:

IMAGE_UPLOADED

published.

Example:

producer.send({
   topic:'image-uploaded',
   messages:[]
})
15. Async Worker Design

Consumers process image later.

Example workers:

thumbnail-worker
compression-worker
moderation-worker

Worker Flow:

Kafka Consumer
   ↓
Process Image
   ↓
Update DB
16. Redis Cache Layer

Store:

image metadata
popular images

Example:

redis.set(imageId,data)
17. Pre-Signed URL LLD

Instead of backend upload:

API
GET /generate-upload-url

Backend:

const url = s3.getSignedUrl()

Frontend uploads directly to S3.

Massive scalability improvement.

18. Database Scaling Design

At scale:

Mongo Sharding

Shard Key:

userId

Because uploads usually queried by user.

19. Cache + CDN Read Flow
User
 ↓
CDN
 ↓
Redis
 ↓
MongoDB

Fast read optimization.

20. Complete Low-Level Flow
Route
 ↓
Middleware
 ↓
Controller
 ↓
Service
 ↓
Compression
 ↓
S3 Upload
 ↓
Mongo Save
 ↓
Kafka Publish
 ↓
Workers
 ↓
Redis Cache
 ↓
CDN Delivery
21. Production-Level Advanced Features
Retry Logic

If S3 fails:

retry upload
Dead Letter Queue

If Kafka consumer fails repeatedly:

move to DLQ
Chunk Upload

Large files split:

chunk1
chunk2
chunk3
Resumable Upload

Internet disconnect:

continue from chunk 7