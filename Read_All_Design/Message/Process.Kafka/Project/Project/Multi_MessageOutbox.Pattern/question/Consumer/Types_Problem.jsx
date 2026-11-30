
🚀 Real company mindset

Companies design consumers with:

retry system ✅
DLQ ✅
delay queues ✅
monitoring (lag) ✅
autoscaling ✅



In real companies, Kafka consumers look 
simple—but they face serious production problems. 
I’ll explain the main ones in easy English + real examples.

🧠 1. Consumer Lag (most common)

Consumer is slower than producer

📦 Example
Producer sends 10,000 messages/sec
Consumer processes 2,000/sec

👉 Lag keeps increasing 📈

❗ Problem
delayed processing
real-time system becomes slow
✅ Solution
add more consumers (parallel)
increase partitions
optimize code
🧠 2. Poison Messages

Some messages always fail

📦 Example
{ "name": "Jugal" }


But code expects email

👉 It fails every time

❗ Problem
infinite retry loop 🔁
system slowdown
✅ Solution
retry limit (3 times)
send to DLQ
🧠 3. Duplicate Processing

Same message processed multiple times

📦 Why?
consumer crash after processing
offset not committed
❗ Problem
double payment 💰
duplicate orders 🛒
✅ Solution
idempotent logic
deduplication (using DB or Redis)
🧠 4. Message Ordering Issues

Messages processed in wrong order

📦 Example
Update balance → ₹100
Update balance → ₹50


But processed like:

₹50 first, then ₹100 ❌

❗ Problem
wrong data
inconsistent state
✅ Solution
use same key (userId/email)
limit partitions per key
🧠 5. Consumer Crash / Restart

Consumer stops suddenly

📦 Example
server down
memory crash
❗ Problem
processing stops
lag increases
✅ Solution
retryConnect (you already use 👍)
container restart (Docker/K8s)
🧠 6. Slow External Services

Consumer depends on DB/API

📦 Example
DB is slow
API timeout
❗ Problem
processing delay
lag increases
✅ Solution
timeout handling
circuit breaker
async processing
🧠 7. Rebalancing Issues

Kafka redistributes partitions

📦 Example
new consumer joins
partitions reassigned
❗ Problem
temporary pause
duplicate processing risk
✅ Solution
handle graceful shutdown
commit offsets properly
🧠 8. Schema Changes (VERY REAL)

Message format changes

📦 Example

Old:

{ "email": "test@gmail.com" }


New:

{ "userEmail": "test@gmail.com" }

❗ Problem
old consumer crashes
✅ Solution
backward compatibility
schema validation
🧠 9. High Memory / CPU Usage

Consumer overloaded

❗ Problem
crashes
slow processing
✅ Solution
batch processing
limit concurrency
🧠 10. Offset Management Issues

Wrong offset handling

❗ Problem
data loss ❌
duplicate processing ❌
✅ Solution
commit after success
use autoCommit carefully
🚀 Real company mindset

Companies design consumers with:

retry system ✅
DLQ ✅
delay queues ✅
monitoring (lag) ✅
autoscaling ✅
💡 Final one-line answer

Kafka consumers face issues like lag, duplicate processing, poison messages, ordering problems, and crashes, which are handled using retries, DLQ, scaling, and proper offset management.