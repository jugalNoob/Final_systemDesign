| Technology                | Easy meaning                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------- |
| **Short Polling**         | Client asks server again and again: **“Any update?”**                               |
| **Long Polling**          | Client asks once; server **waits until new data**, then responds.                   |
| **SSE**                   | Server keeps one connection open and **pushes updates to client**.                  |
| **Socket.IO / WebSocket** | **Two-way real-time communication** — client and server can both send data anytime. |


Remember
Short Polling → Ask again and again 🔄
Long Polling  → Ask → Wait → Response
SSE           → Server → Client 📡
WebSocket     → Client ↔ Server 🔄