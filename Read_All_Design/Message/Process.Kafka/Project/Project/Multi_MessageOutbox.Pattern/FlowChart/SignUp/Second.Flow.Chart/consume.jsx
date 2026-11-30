🔥 REAL WORLD FLOW (Instagram style)
Signup API
   ↓
Kafka Event
   ↓
Consumer processes
   ↓
DB updated (status = SUCCESS)
   ↓
Notification service emits event
   ↓
Frontend gets update via:
   - WebSocket OR
   - polling OR
   - push notification
