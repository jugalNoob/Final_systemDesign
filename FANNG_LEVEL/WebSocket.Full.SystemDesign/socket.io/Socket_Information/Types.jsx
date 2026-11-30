| Method/Type             | Scope             | Includes Sender? | Use Case                         |
| ----------------------- | ----------------- | ---------------- | -------------------------------- |
| `socket.emit`           | Single client     | Yes              | Private messages                 |
| `io.emit`               | All clients       | Yes              | Global announcements             |
| `socket.broadcast.emit` | All except sender | No               | Chat messages, notifications     |
| `socket.to(room).emit`  | Specific room     | No               | Chat rooms, game lobbies         |
| `io.in(room).emit`      | Specific room     | Yes              | Room-wide updates                |
| `io.of(namespace).emit` | Namespace         | Depends          | Module separation, multi-tenancy |

🔹 Production Tips

Rooms + namespaces → structure large apps

Avoid io.emit too often → may overload clients

Cluster scaling → use Redis adapter

Broadcast carefully → high traffic can slow server

Emit only necessary data → optimize bandwidth