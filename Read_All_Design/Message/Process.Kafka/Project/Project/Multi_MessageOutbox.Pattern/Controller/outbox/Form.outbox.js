import Outbox from "../models/OutBox.js";
import { initProducer, sendMessage } from "../kafka/producer/login.producer.js";
import connectDB from "../db/conn.js";

let isProcessing = false;

export const processOutbox = async () => {
  if (isProcessing) return;
  isProcessing = true;

  try {
    
    
    const events = await Outbox.find({
      status: "PENDING",
      nextRetryAt: { $lte: new Date() },
      processAt: { $lte: new Date() }
    }).limit(20); // 🔥 batch processing



    for (const event of events) {
      try {
        event.status = "PROCESSING";
        await event.save();

        await sendMessage("signUp_user", {
          eventId: event._id.toString(),
          eventType: event.eventType,
          payload: event.payload,
        });

        event.status = "SENT";
        await event.save();

      } catch (err) {
        console.error("Outbox error:", err.message);

        event.retryCount += 1;

        if (event.retryCount < 3) {
          event.status = "PENDING";
          event.nextRetryAt = new Date(Date.now() + 2 ** event.retryCount * 1000);
        } else {
          event.status = "FAILED";
        }

        await event.save();
      }
    }

  } finally {
    isProcessing = false;
  }
};

export const startOutboxWorker = async () => {
  await connectDB();
  await initProducer();

  setInterval(processOutbox, 3000);

  console.log("✅ Outbox worker started");
};
