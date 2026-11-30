import mongoose from "mongoose";
import Outbox from "../../../models/OutBox.js";
import emailQueue from '../../../queues/sendMail_queue.js';

import { initProducer , sendMessage} from '../../../Kafka.Home/producer/login.producer.js';

import {retryConnect} from '../utlis/retry/retryFnDb_Connect.js'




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

          await sendMessage("user-events", {
  eventType: event.eventType,
  payload: event.payload,
  eventId: event._id
});

            // Send event to Kafka
        await retryConnect(
  () =>
    sendMessage("user-events", {
      eventType: event.eventType,
      payload: event.payload,
      eventId: event._id,
    }),
  5 // retries
);
            break;


          case "SEND_WELCOME_EMAIL":

            // Add job to BullMQ
          await retryConnect(
  () =>
    emailQueue.add("send-welcome-email", event.payload, {
      jobId: event._id.toString(),
      removeOnComplete: true,
    }),
  5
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

      }catch (err) {


      }


  console.error("❌ Event failed:", err.message);

  const retryCount = event.retryCount || 0;
  const maxRetries = 3;

  if (retryCount < maxRetries) {
    const delay = Math.pow(2, retryCount) * 1000;

    await Outbox.updateOne(
      { _id: event._id },
      {
        $set: {
          status: "FAILED",
          nextRetryAt: new Date(Date.now() + delay),
        },
        $inc: { retryCount: 1 },
      }
    );

    console.log(`🔁 Scheduled retry in ${delay} ms`);
  } 
  
  



 initProducer()

import connectDB from "../../../db/conn.js";

await connectDB();

setInterval(processOutbox, 5000);


 initProducer()

import connectDB from "../../../db/conn.js";

await connectDB();

setInterval(processOutbox, 5000);
