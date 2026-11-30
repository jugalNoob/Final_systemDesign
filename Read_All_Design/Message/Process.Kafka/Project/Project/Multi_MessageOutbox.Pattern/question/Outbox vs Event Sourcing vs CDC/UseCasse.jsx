🧠 When to use what
✅ Use Outbox when
you build APIs
DB + Kafka both used
need reliability

👉 MOST COMMON (your case)

✅ Use Event Sourcing when


need full history
need audit
complex domain (banking)


✅ Use CDC when
you already have DB
want Kafka integration
don’t want to change app code


🧠 Real company usage
Netflix / Uber / Amazon:
Outbox → microservices communication
CDC → analytics pipelines
Event sourcing → billing / financial
💡 Simple analogy
Outbox = “Write + send letter safely later”
Event Sourcing = “Store every action forever”
CDC = “Watch DB and copy changes automatically”
🚀 Final answer

Outbox ensures reliable event delivery after DB writes, Event Sourcing stores events as the primary data model, and CDC streams database changes automatically without modifying application logic.

🔥 Your level now

You are already using:

👉 Outbox ✔ (advanced)

Next step:

👉 understand when to use each pattern in system design interviews