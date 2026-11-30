import { getProducer } from "../Produer.Init/Prodcuer.js";
// import { CompressionTypes } from "kafkajs";
export async function sendMessage(topic, messageObj) {

    try {

        const producer = getProducer();

        if (!messageObj?.payload?.email) {
            throw new Error("Missing 'email' in message payload");
        }

        console.log("🚀 Sending to Kafka:", {
            topic,
            eventId: messageObj.eventId,
            email: messageObj.payload.email
        });

        const result = await producer.send({
            topic,
            messages: [
                {
                    key: messageObj.payload.email,

                    value: JSON.stringify({
                        ...messageObj,
                        processAt: Date.now() + 10000
                    })
                }
            ]
        });

        console.log("✅ Kafka send result:", result);

    } catch (error) {

        console.error(
            "❌ Kafka send error:",
            error.message || error
        );

        throw error;
    }
}


