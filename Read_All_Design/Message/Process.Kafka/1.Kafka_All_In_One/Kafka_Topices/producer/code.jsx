// kafka/producer/login.producer.js
import {kafka} from "../../Conifg/Kafka.Client/client.js";
import { CompressionTypes } from "kafkajs";


let producer;


export async function sendMessage(topic, messageObj) {
  try {
    if (!producer) throw new Error("Kafka producer is not initialized.");
    if (!messageObj?.payload?.email) throw new Error("Missing 'email' in message payload");

    await producer.send({
      topic,
      messages: [
        {
          key: messageObj.payload.email, // ✅ Fixed referencing
          value: JSON.stringify({
            ...messageObj,
            processAt: Date.now() + 10000 // Instruct consumer to delay 10 sec
          }),
        },
      ],
    });

    console.log(`📩 Sent to "${topic}":`, messageObj.eventId);
  } catch (error) {
    console.error("❌ Kafka send error:", error.message || error);
    throw error;
  }
}