// kafka/producer/login.producer.js
import {kafka} from "../../../Command/Conifg/Kafka.Client/client.js";
import { CompressionTypes } from "kafkajs";



let producer;

export async function initProducer() {
  try {
    if (producer) return; 

    producer = kafka.producer({
      allowAutoTopicCreation: false,
      idempotent: true,
      maxInFlightRequests: 5,
      retry: { retries: 10 },
      compression: CompressionTypes.ZSTD,
    });

    await producer.connect();
    console.log("✅ Kafka Producer connected (signUp)");
  } catch (error) {
    console.error("❌ Kafka init error:", error.message);
  }
}



// kafka/producer/login.producer.js
import {kafka} from "../../Conifg/Kafka.Client/client.js";
import { CompressionTypes } from "kafkajs";


let producer;


export async function sendMessage(topic, messageObj) {
  try {
    if (!producer) throw new Error("Kafka producer is not initialized.");
    if (!messageObj?.payload?.email) throw new Error("Missing 'email' in message payload");

    await producer.send({
   topic: "orders",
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







// kafka/producer/login.producer.js
import {kafka} from "../../Conifg/Kafka.Client/client.js";




let producer

const stopProducer = async () => {
  if (producer) {
    await producer.disconnect();
    console.log("✅ Producer disconnected");
  }
  process.exit(0);
};

process.on("SIGINT", stopProducer);
process.on("SIGTERM", stopProducer);