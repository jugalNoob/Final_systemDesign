2️⃣ DLQ Topic Producer🚀 2️⃣ DLQ Topic Producer
🔥 Purpose

Store failed messages for:

debugging
manual reprocessing
⚡ Code: DLQ Producer
// dlq.producer.js
import { sendMessage } from "../producer/login.producer.js";

export async function sendToDLQ(event, error) {
  const dlqEvent = {
    ...event,
    error: error.message,
    failedAt: new Date(),
  };

  await sendMessage("signup_dlq", dlqEvent);
}