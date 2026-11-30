WebSocket Message Flow
User A sends message
        |
        v

+----------------+
| WS Server-1    |
+----------------+
        |
        v

+----------------+
| Redis PubSub   |
+----------------+
        |
        v

+----------------+
| WS Server-2    |
+----------------+
        |
        v

User B receives message