WebRTC Full Architecture
          Initial Connection Setup

+-------------+      SDP/ICE      +-------------+
|   User A    | <---------------> |   User B    |
+-------------+                   +-------------+
       \                                 /
        \                               /
         \                             /
          v                           v

              +------------------+
              | Signaling Server |
              +------------------+

After setup:


After setup:

Video/Audio goes directly peer-to-peer
WebRTC NAT Traversal
             +-------------+
             | STUN Server |
             +-------------+
                    |
                    v

Find public IP address
TURN Server (Fallback Relay)
User A
   |
   v

+-------------+
| TURN Server |
+-------------+
   |
   v

User B

Used when direct peer connection fails.