import mongoose from "mongoose";
import Outbox from "../../../models/OutBox.js";
import emailQueue from '../../../queues/sendMail_queue.js';

import { initProducer , sendMessage} from '../../../Kafka.Home/producer/login.producer.js';


import mongoose from "mongoose";
import Outbox from "../../../models/OutBox.js";
import connectDB from "../../../db/conn.js";

import {
  initProducer,
  sendMessage,
} from "../../../Kafka.Home/producer/login.producer.js";

let isProcessing = false;

export const processOutbox = async () => {

  if (isProcessing) {
    return;
  }

  isProcessing = true;

  try {

    // Reset stuck PROCESSING events (optional but recommended)
    await Outbox.updateMany(
      {
        status: "PROCESSING",
        processingStartedAt: {
          $lt: new Date(Date.now() - 60 * 1000)
        }
      },
      {
        $set: {
          status: "PENDING"
        }
      }
    );

    while (true) {

      const event = await Outbox.findOneAndUpdate(
        {
          status: "PENDING"
        },
        {
          $set: {
            status: "PROCESSING",
            processingStartedAt: new Date()
          }
        },
        {
          new: true,
          sort: {
            createdAt: 1
          }
        }
      );

      if (!event) {
        break;
      }

      try {

        switch (event.eventType) {

          case "USER_SIGNUP":

            await sendMessage(
              "user-events",
              {
           eventId: event._id.toString(),
          eventType: event.eventType,
          payload: event.payload,
              }
            );

            console.log(
              `✅ Kafka message sent for event ${event._id}`
            );

            break;

          default:

            console.log(
              `⚠️ Unknown event type: ${event.eventType}`
            );

            break;
        }

        await Outbox.updateOne(
          {
            _id: event._id
          },
          {
            $set: {
              status: "SENT",
              processedAt: new Date()
            }
          }
        );

      } catch (error) {

        console.error(
          `❌ Event Failed: ${event._id}`,
          error.message
        );

        await Outbox.updateOne(
          {
            _id: event._id
          },
          {
            $set: {
              status: "PENDING"
            },
            $inc: {
              retryCount: 1
            }
          }
        );
      }
    }

  } catch (error) {

    console.error(
      "❌ Outbox Worker Error:",
      error.message
    );

  } finally {

    isProcessing = false;

  }
};

const startWorker = async () => {

  try {

    await connectDB();

    await initProducer();

    console.log("✅ MongoDB Connected");
    console.log("✅ Kafka Producer Connected");
    console.log("✅ Outbox Worker Started");

    processOutbox();

    setInterval(
      processOutbox,
      5000
    );

  } catch (error) {

    console.error(
      "❌ Worker Startup Failed:",
      error.message
    );

    process.exit(1);
  }
};

startWorker();
 initProducer()

