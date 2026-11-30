1️⃣ Dead Letter Queue (DLQ)
import { Queue } from "bullmq";
import { connection } from "../queue/queuebullmq.js";

const deadLetterQueue = new Queue("send-welcome-email_DLQ", {
  connection
});

export default deadLetterQueue;

What it does:

DLQ = Dead Letter Queue

A special queue to store jobs that failed too 
many times or could not be processed successfully.

Keeps your main queue clean and manageable.

Example: if sending an email fails after 3 retries,
 it goes to the DLQ for inspection.

✅ Interview Tip:

“DLQ is used to capture failed jobs for monitoring or 
manual intervention without blocking the main queue.”

