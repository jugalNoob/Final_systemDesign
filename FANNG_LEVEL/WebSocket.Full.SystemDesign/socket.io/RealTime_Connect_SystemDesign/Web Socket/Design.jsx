4️⃣ WebSocket System Design

4️⃣ WebSocket System Design
        Full Duplex Connection

+-------------+  <=============>  +------------------+
|   Client    |                   | WebSocket Server |
+-------------+  <=============>  +------------------+
                                           |
                                           |
                                           v
                                   +---------------+
                                   | Redis PubSub |
                                   +---------------+
                                           |
                                           v
                                   +---------------+
                                   | Kafka Queue  |
                                   +---------------+
                                           |
                                           v
                                   +---------------+
                                   | Database      |
                                   +---------------+