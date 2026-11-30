// kafka/producer/login.producer.js
import {kafka} from "../../../config/Kafka.Client/client.js";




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