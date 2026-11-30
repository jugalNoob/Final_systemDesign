2️⃣ Cascading Failure

Definition:
One service slows → downstream services overload 
→ system collapse.

Example:
LLM API slow → Worker threads block → Queue builds → API times out.

Fix:

Circuit breaker

Timeout

Bulkhead isolation

Load shedding

Circuit breaker pattern popularized by:

Netflix (Hystrix model)