🔁 Step 8: Like System (Deep but simple)

When user likes:

Step-by-step:
API receives like
Check if already liked (avoid duplicate)
Update Redis counter
Store userId in set:
post:likes:users:101 → {user1, user2}

Async worker updates DB

👉 This ensures:

No duplicate likes
Fast response