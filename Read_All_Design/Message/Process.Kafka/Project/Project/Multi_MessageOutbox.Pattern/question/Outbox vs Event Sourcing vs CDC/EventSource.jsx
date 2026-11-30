🧠 2. Event Sourcing
📦 Idea

Store events as the main source of truth (NOT current state)

🔄 Flow
User signup →
   Event: USER_CREATED
   Event: EMAIL_UPDATED
   Event: PASSWORD_CHANGED

🧠 DB looks like:
events table:
  USER_CREATED
  NAME_UPDATED
  EMAIL_UPDATED


👉 Current state = rebuild from events

✅ Use case
banking systems 💰
audit logs
version history systems
financial transactions
✅ Pros
full history
easy debugging
time travel (replay events)
❌ Cons
complex
hard queries
need projections (read models)