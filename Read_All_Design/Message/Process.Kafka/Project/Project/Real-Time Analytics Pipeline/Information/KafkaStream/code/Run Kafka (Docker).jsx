🚀 3. Run Kafka (Docker)
version: "3"
services:
  zookeeper:
    image: confluentinc/cp-zookeeper:latest
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181

  kafka:
    image: confluentinc/cp-kafka:latest
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1


Run:

docker-compose up -d

🚀 4. Create Kafka Topic
docker exec -it <kafka_container> bash

kafka-topics --create \
  --topic click-events \
  --bootstrap-server localhost:9092 \
  --partitions 3 \
  --replication-factor 1

🚀 5. Test the system
Send event:
POST /click
{
  "productId": "A1",
  "userId": "U1"
}

Check analytics:
GET /analytics/A1


Response:

{
  "productId": "A1",
  "clicks": 15
}

🧠 WHAT YOU BUILT (IMPORTANT)

You just built a:

🚀 REAL-TIME ANALYTICS SYSTEM
User Action
   ↓
Node.js API
   ↓
Kafka (event stream)
   ↓
Consumer (processing)
   ↓
Redis (live storage)
   ↓
API (dashboard)

🔥 WHY THIS IS JOB-LEVEL PROJECT

This shows:

✔ Kafka event streaming
✔ Redis caching
✔ Real-time processing
✔ Distributed system design
✔ Scalable architecture

🚀 INTERVIEW EXPLANATION (SAY THIS)

I built a real-time analytics pipeline using Node.js, Kafka, and Redis. Node.js produces events to Kafka, a consumer processes events in real-time, and Redis stores aggregated results for fast retrieval via APIs.