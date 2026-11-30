3️⃣ Retry Storm

Definition:
Clients retry aggressively → overload becomes worse.

Example:
LLM API fails → 10k clients retry instantly → total collapse.

Fix:

Exponential backoff

Jitter

Max retry limit

Correct strategy:

delay = base * 2^attempt + random_jitter