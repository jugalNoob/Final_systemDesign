Blinkit / Delivery Live Tracking System Design

Apps like Blinkit, Swiggy, and Zomato use a combination of:

GPS
WebSocket
Redis
Kafka
Maps
Microservices
Real-time streaming

to show:

"Delivery boy is 2 minutes away"

in real time.

Full Flow
Customer buys product
        ↓
Order Created
        ↓
Nearest Delivery Boy Assigned
        ↓
Delivery Boy App sends GPS every few seconds
        ↓
Backend processes location
        ↓
WebSocket pushes updates to customer
        ↓
Customer sees live moving bike
High-Level Architecture
                CUSTOMER APP
                      │
               (WebSocket)
                      │
                      ▼
               API Gateway
                      │
 ┌────────────────────┼────────────────────┐
 ▼                    ▼                    ▼
Order Service   Tracking Service    Delivery Service
 ▼                    ▼                    ▼
MongoDB         Redis GeoStore       Driver DB
 ▼                    ▼
Kafka Events     WebSocket Server
                      │
                      ▼
               Customer Live Map
Step 1 — User Places Order

Customer:

Buy Milk + Bread

Frontend sends:

POST /create-order

Example:

{
  "userId": "U100",
  "items": ["milk", "bread"],
  "address": "Delhi"
}
Step 2 — Order Service

Backend creates:

{
  "orderId": "ORD999",
  "status": "PLACED"
}

Stored in:

PostgreSQL
MySQL
MongoDB
Step 3 — Find Nearby Delivery Boy

This is VERY important.

Delivery partners continuously send GPS coordinates.

Example:

{
  "driverId": "D10",
  "lat": 28.6139,
  "lng": 77.2090
}

Stored in Redis GEO.

Why Redis GEO?

Because it is super fast for:

Find nearest drivers within 2 km

Example:

GEOADD drivers

Search:

GEORADIUS
Matching Algorithm
New Order
    ↓
Find nearest drivers
    ↓
Check:
- online?
- free?
- battery?
- active order?
    ↓
Assign best driver
Architecture
               ORDER CREATED
                      │
                      ▼
              Matching Service
                      │
          ┌───────────┴───────────┐
          ▼                       ▼
    Redis GEO              Driver Status
          ▼                       ▼
     Nearby Drivers        Available?
          │
          ▼
    Assign Driver
Step 4 — Driver Accepts

Driver app gets push notification:

New Order Available

Usually via:

Firebase Cloud Messaging
WebSocket
MQTT
Step 5 — Live Tracking Starts

This is core realtime system.

Driver app sends GPS every 2–5 seconds.

Driver App
    ↓
GPS Coordinates
    ↓
Tracking API

Example:

{
  "driverId": "D10",
  "lat": 28.6122,
  "lng": 77.2290,
  "speed": 40
}
Why Not Database Every 2 Seconds?

Because millions of writes.

Too expensive.

Instead:

System	Purpose
Redis	realtime location
Kafka	streaming
DB	long-term storage
Real-Time Tracking Flow
Driver GPS
    ↓
Tracking Service
    ↓
Redis
    ↓
WebSocket Server
    ↓
Customer App
WebSocket Importance

Without WebSocket:

Customer asks every second:
"Where are you?"

Huge server load.

With WebSocket:

Server PUSHES updates automatically

Very scalable.

WebSocket Architecture
Customer App
      ▲
      │ live updates
      │
WebSocket Gateway
      ▲
      │
Tracking Service
      ▲
      │
Driver GPS Updates
Customer Map Movement

Customer does NOT receive video.

Only coordinates.

Example:

{
  "lat": 28.6121,
  "lng": 77.2288
}

Frontend moves bike icon on map.

Which Maps Are Used?

Usually:

Google Maps
Mapbox
OpenStreetMap
ETA (Estimated Time Arrival)

ETA engine calculates:

distance + traffic + speed + weather

Example:

2.1 km away
5 mins remaining

Usually uses:

Graph algorithms
Historical traffic
ML prediction
Kafka Usage

Kafka handles event streaming.

Example:

GPS Update
    ↓
Kafka Topic
    ↓
Consumers:
- analytics
- fraud detection
- ETA engine
- heatmaps
Kafka Architecture
Driver GPS
     ↓
 Kafka Topic
     ↓
 ┌─────────────┬──────────────┬─────────────┐
 ▼             ▼              ▼
Analytics    ETA Engine   Fraud Detection
Fraud Detection

System detects:

fake GPS
driver not moving
cheating routes
app spoofing

Example:

Driver speed = 200 km/h
→ impossible
→ flag account
Scaling for Millions
1. Redis Cluster

Stores live GPS.

2. Kafka Partitions

Millions of events/sec.

3. WebSocket Clusters

Thousands of persistent connections.

4. CDN

For maps/images.

Database Design
Orders Table
{
  "orderId": "ORD1",
  "userId": "U1",
  "driverId": "D1",
  "status": "DELIVERING"
}
Location Table (Long-Term)

Usually not every second.

Maybe every 1 minute.

{
  "driverId": "D1",
  "lat": 28.61,
  "lng": 77.22,
  "timestamp": 123456
}
Why System Uses Memory (Redis)

Because:

Realtime systems need milliseconds latency.

Database disk is slower.

Redis is RAM-based.

Important Interview Concepts