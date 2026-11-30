⚡ Update Consumer
import { sendToRetry } from "../retry/retry.producer.js";
import { sendToDLQ } from "../dlq/dlq.producer.js";

catch (err) {
  const retryCount = (data.retryCount || 0) + 1;

  if (retryCount < 3) {
    await sendToRetry(data, retryCount);
    console.log("🔁 Retrying:", data.eventId);
  } else {
    await sendToDLQ(data, err);
    console.log("💀 Sent to DLQ:", data.eventId);
  }

  // commit offset so it doesn't block
  await consumer.commitOffsets([
    {
      topic,
      partition,
      offset: (Number(message.offset) + 1).toString(),
    },
  ]);
}