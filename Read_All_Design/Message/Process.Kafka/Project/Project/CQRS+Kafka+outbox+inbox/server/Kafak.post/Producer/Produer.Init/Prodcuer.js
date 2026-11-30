import { kafka } from "../../../config/Kafka.Client/client.js";

let producerInstance = null;

export const initProducer = async () => {
    if (producerInstance) {
        return producerInstance;
    }

    const producer = kafka.producer({
        allowAutoTopicCreation: false,
        idempotent: true
    });

    try {
        await producer.connect();

        producerInstance = producer;

        console.log("✅ Kafka Producer Connected");

        return producerInstance;

    } catch (error) {
        producerInstance = null;

        console.error(
            "❌ Kafka Producer Connection Failed:",
            error.message
        );

        throw error;
    }
};

export const getProducer = () => {
    if (!producerInstance) {
        throw new Error(
            "Producer not initialized. Call initProducer first."
        );
    }

    return producerInstance;
};