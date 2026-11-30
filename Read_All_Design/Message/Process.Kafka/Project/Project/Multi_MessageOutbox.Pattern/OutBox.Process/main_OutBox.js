import mongoose from "mongoose";
import Outbox from "../../../models/OutBox.js";
import emailQueue from '../../../queues/sendMail_queue.js';

import { initProducer , sendMessage} from '../../../Kafka.Home/producer/login.producer.js';

// import Outbox from "../models/OutBox.js";
// import { sendMessage, initProducer } from "../kafka/producer.js";
// import { emailQueue } from "../queue/emailQueue.js";



let isProcessing = false;

const MAX_RETRIES = 3;

export const processOutbox = async () => {
  // Prevent overlapping execution
  if (isProcessing) return;

  isProcessing = true;

  try {
    while (true) {
      // Get oldest PENDING event
      const event = await Outbox.findOneAndUpdate(
        {
          status: "PENDING",
          retryCount: { $lt: MAX_RETRIES },
        },
        {
          $set: {
            status: "PROCESSING",
            processingAt: new Date(),
          },
        },
        {
          new: true,
          sort: {
            createdAt: 1,
          },
        }
      );

      // No pending event
      if (!event) {
        break;
      }

      try {
        // =========================
        // PROCESS EVENT
        // =========================

        switch (event.eventType) {
          case "USER_SIGNUP": {
            // Send event to Kafka

            await sendMessage("user-events", {
              eventType: event.eventType,
              payload: event.payload,
              eventId: event._id.toString(),
            });

            break;
          }

          case "SEND_WELCOME_EMAIL": {
            // Add job to BullMQ

            await emailQueue.add(
              "send-welcome-email",
              event.payload,
              {
                jobId: event._id.toString(),

                removeOnComplete: true,
              }
            );

            break;
          }

          default: {
            throw new Error(
              `Unknown event type: ${event.eventType}`
            );
          }
        }

        // =========================
        // SUCCESS
        // =========================

        await Outbox.updateOne(
          {
            _id: event._id,
          },
          {
            $set: {
              status: "SENT",
              processedAt: new Date(),
            },
          }
        );

        console.log(
          "✅ Event processed:",
          event.eventType,
          event._id.toString()
        );
      } catch (error) {
        // =========================
        // EVENT FAILED
        // =========================

        const nextRetryCount =
          (event.retryCount || 0) + 1;

        console.error(
          "❌ Event failed:",
          event._id.toString(),
          error.message
        );

        // =========================
        // RETRY
        // =========================

        if (nextRetryCount < MAX_RETRIES) {
          await Outbox.updateOne(
            {
              _id: event._id,
            },
            {
              $set: {
                status: "PENDING",
                lastError: error.message,
                processingAt: null,
              },
              $inc: {
                retryCount: 1,
              },
            }
          );

          console.log(
            `🔄 Retrying event ${event._id}. Attempt ${nextRetryCount}/${MAX_RETRIES}`
          );
        } else {
          // =========================
          // MAX RETRIES REACHED
          // =========================

          await Outbox.updateOne(
            {
              _id: event._id,
            },
            {
              $set: {
                status: "FAILED",
                lastError: error.message,
                processingAt: null,
                failedAt: new Date(),
              },
              $inc: {
                retryCount: 1,
              },
            }
          );

          console.error(
            `☠️ Event permanently failed after ${MAX_RETRIES} attempts:`,
            event._id.toString()
          );
        }
      }
    }
  } catch (error) {
    console.error(
      "❌ Outbox Worker Error:",
      error.message
    );
  } finally {
    // Always unlock
    isProcessing = false;
  }
};


// =========================
// START WORKER
// =========================

const startWorker = async () => {
  try {
    // 1. Connect MongoDB
    await connectDB();

    console.log("✅ MongoDB Connected");

    // 2. Connect Kafka Producer
    await initProducer();

    console.log("✅ Kafka Producer Connected");

    console.log("✅ Outbox Worker Started");

    // Process immediately
    await processOutbox();

    // Process every 5 seconds
    setInterval(() => {
      processOutbox();
    }, 5000);

  } catch (error) {
    console.error(
      "❌ Worker Startup Failed:",
      error.message
    );

    process.exit(1);
  }
};

startWorker();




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
