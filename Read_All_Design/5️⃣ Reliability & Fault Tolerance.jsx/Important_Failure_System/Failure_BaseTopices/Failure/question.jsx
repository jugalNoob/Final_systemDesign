🧠 How to Use This in Interview

If asked:

👉 “How do you handle failures?”

You can summarize:

“I use timeout to avoid blocking, retries with exponential backoff for
 transient failures, circuit breakers to prevent cascading failures, 
 and DLQs for failed Kafka messages. I also ensure idempotency to 
 avoid duplicates and use graceful degradation to 
 serve fallback responses.”

💥 This = top 1% answer

🔥 Pro Tip (VERY IMPORTANT)

👉 Don’t just memorize this table
👉 Map it to your project like:

Retry → Kafka consumer
DLQ → Failed messages
Circuit breaker → DB calls
Cache → graceful fallback