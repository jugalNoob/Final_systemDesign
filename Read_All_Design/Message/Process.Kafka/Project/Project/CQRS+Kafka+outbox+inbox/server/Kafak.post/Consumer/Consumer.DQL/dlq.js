import { kafka } from "../../../config/Kafka.Client/client.js";



let dlqProducer;

export async function initDLQProducer() {

    if (dlqProducer) {
        return;
    }

    dlqProducer = kafka.producer();

    await dlqProducer.connect();

    console.log("✅ DLQ Producer connected");
}

export async function sendToDLQ(
    topic,
    key,
    value,
    error
) {

    if (!dlqProducer) {
        throw new Error(
            "DLQ producer not initialized"
        );
    }

    await dlqProducer.send({
        topic: `${topic}_DLQ`,

        messages: [
            {
                key,

                value: JSON.stringify({
                    originalMessage: value,
                    error: error.message,
                    failedAt: new Date().toISOString()
                })
            }
        ]
    });

    console.log(
        `📦 Sent to ${topic}_DLQ`
    );
}