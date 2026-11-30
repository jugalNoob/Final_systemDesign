Perfect — here’s the Leaky Bucket Rate Limiter in clean ASCII (interview-ready) 👇

🧱 Full System Design (ASCII)
                +------------------+
                |      👤 User      |
                +--------+---------+
                         |
                         v
               +----------------------+
               |   Rate Limiter       |
               |   (Leaky Bucket)     |
               +----------+-----------+
                          |
          +---------------+----------------+
          |                                |
          v                                v
+---------------------+        +----------------------+
|  Queue NOT Full     |        |   Queue FULL         |
+----------+----------+        +----------+-----------+
           |                              |
           v                              v
+---------------------+        +----------------------+
|  Add Request to     |        |   Reject Request     |
|  Bucket (Queue)     |        |   (HTTP 429)         |
+----------+----------+        +----------------------+
           |
           v
     +------------+
     |  Server    |
     +------------+

🪣 Leaky Bucket Internal Working
        +--------------------------+
        |      LEAKY BUCKET        |
        |--------------------------|
        | Capacity: 5 requests     |
        | Queue: FIFO              |
        +------------+-------------+
                     |
                     v
              (constant leak)
                 3 req/sec

🔄 Flow Example (Step-by-Step)
Incoming requests (burst):
[ R1 R2 R3 R4 R5 R6 R7 ]

Bucket capacity = 5

Step 1:
Bucket = [R1 R2 R3 R4 R5]
→ R6, R7 ❌ rejected (queue full)

Step 2 (processing starts):
Leak rate = 3 req/sec

After 1 sec:
Processed → R1, R2, R3
Remaining → [R4 R5]

After next sec:
Processed → R4, R5
Bucket empty
