import Outbox from "../models/Outbox.js";
import { emailQueue } from "../queue/emailQueue.js";



/// Adavance  ---------------------------->>

const processOutbox = async () => {
  
  const event = await Outbox.findOneAndUpdate(
    { status: "PENDING" },
    {
      status: "PROCESSING",
      processingAt: new Date()
    },
    { new: true }
  );

  if (!event) return;

  try {
    await sendMessage("signUp_user", event.payload);

    event.status = "SENT";
    await event.save();

  } catch (err) {
    event.status = "FAILED";
    event.retryCount = (event.retryCount || 0) + 1;
    await event.save();
  }
};

setInterval(processOutbox, 5000);
