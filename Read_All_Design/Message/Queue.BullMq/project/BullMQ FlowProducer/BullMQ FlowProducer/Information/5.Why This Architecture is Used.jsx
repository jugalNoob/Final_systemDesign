🔹 Why This Architecture is Used

1. Fault Tolerance
If payment fails → retry only payment step


2. Scalability
Each step runs on different workers


3. Observability
You know which step failed


4. Retry Control
Different retry strategy per step