🧠 FAANG-Level Insight

Big companies separate:

Write Path
and
Read Path

This is called:

CQRS Pattern

(Command Query Responsibility Segregation)


| Path         | Purpose |
| ------------ | ------- |
| Command side | writes  |
| Query side   | reads   |



Very advanced system design concept.

🚀 Final Mental Model
          FAN-IN
Many Users → Upload → Kafka → DB

          FAN-OUT
One Post → CDN/Redis → Millions Read

This is how modern internet-scale systems work.