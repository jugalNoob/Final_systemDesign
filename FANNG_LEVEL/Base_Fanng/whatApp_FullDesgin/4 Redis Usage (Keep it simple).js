⚡ Step 4: Redis Usage (Keep it simple)

You don’t need 20 keys. Just explain 3–4:

1. Online Status
presence:101 → online

2. Connection Mapping
connection:101 → socketId


👉 Used to send message directly

3. Pending Messages
pending:101 → [msg1, msg2]


👉 For offline users

4. Typing Indicator
typing:conv1:101 (TTL 5 sec)


👉 Explain WHY:

“Redis is used because it is fast and supports real-time operations.”