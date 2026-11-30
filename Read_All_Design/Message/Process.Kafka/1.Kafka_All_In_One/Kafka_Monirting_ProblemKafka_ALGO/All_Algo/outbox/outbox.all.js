import mongoose from "mongoose";
import Outbox from "../../../models/OutBox.js";
import emailQueue from '../../../queues/sendMail_queue.js';

import { initProducer , sendMessage} from '../../../Kafka.Home/producer/login.producer.js';

// import Outbox from "../models/OutBox.js";
// import { sendMessage, initProducer } from "../kafka/producer.js";
// import { emailQueue } from "../queue/emailQueue.js";

let isProcessing = false;

export const processOutbox = async () => {

  if (isProcessing) return;
  isProcessing = true;

  try {

    while (true) {

      // Get oldest pending event
      const event = await Outbox.findOneAndUpdate(
        { status: "PENDING" },
        { $set: { status: "PROCESSING" } },
        { new: true, sort: { createdAt: 1 } }
      );

      if (!event) break;

      try {

        switch (event.eventType) {

          case "USER_SIGNUP":

//           await sendMessage("user-events", {
//   eventType: event.eventType,
//   payload: event.payload,
//   eventId: event._id
// });

            // Send event to Kafka
            await sendMessage("user-events", {
              eventType: event.eventType,
              payload: event.payload,
              eventId: event._id
            });

            break;


          case "SEND_WELCOME_EMAIL":

            // Add job to BullMQ
            await emailQueue.add(
              "send-welcome-email",
              event.payload,
              {
                jobId: event._id.toString(),
                removeOnComplete: true
              }
            );

            break;


          default:
            console.log("⚠️ Unknown event:", event.eventType);

        }

        console.log("✅ Event processed:", event.eventType);

        await Outbox.updateOne(
          { _id: event._id },
          { $set: { status: "SENT" } }
        );

      } catch (err) {

        console.error("❌ Event failed:", err.message);

        await Outbox.updateOne(
          { _id: event._id },
          { $set: { status: "FAILED" } }
        );

      }

    }

  } finally {

    isProcessing = false;

  }

};


 initProducer()

import connectDB from "../../../db/conn.js";

await connectDB();

setInterval(processOutbox, 5000);


// // ✅ CONNECT MONGODB FIRST
// mongoose.connect("mongodb://127.0.0.1:27017/mydb")
// .then(() => {

//   console.log("✅ MongoDB connected");

//   setInterval(processOutbox, 5000);

//   console.log("📤 Outbox Processor Running");

// })
// .catch((err) => {
//   console.error("MongoDB connection error:", err);
// });
