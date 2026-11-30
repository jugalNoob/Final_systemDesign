🧠 Rooms vs Namespaces (Quick Comparison)

| Feature    | Namespace                  | Room                                         |
| ---------- | -------------------------- | -------------------------------------------- |
| Purpose    | Big separation / features  | Small separation / groups                    |
| Example    | `/chat`, `/notification`   | `room1`, `room2` inside `/chat`              |
| Connection | Client connects separately | User joins multiple rooms inside a namespace |
| Use        | Different logic, security  | Grouping users, private chats                |
