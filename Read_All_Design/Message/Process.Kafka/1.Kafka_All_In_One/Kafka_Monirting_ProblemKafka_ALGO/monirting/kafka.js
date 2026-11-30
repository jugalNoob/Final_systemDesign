import kafka from "../../client/client.js";

export let latestOffset = 0;

export let consumerOffset = 0;

let consumer;

export async function startConsumer() {

    consumer = kafka.consumer({
        groupId: "signup-email-group"
    });

    await consumer.connect();

    await consumer.subscribe({
        topic: "signUp_user",
        fromBeginning: false,
    });

    await consumer.run({

        autoCommit: false,

        eachMessage: async ({
            topic,
            partition,
            message
        }) => {

            latestOffset = Number(message.offset);

            const data = JSON.parse(
                message.value.toString()
            );

            try {

                console.log(
                    "Processed:",
                    data.eventId
                );

                consumerOffset =
                    Number(message.offset) + 1;

                await consumer.commitOffsets([
                    {
                        topic,
                        partition,
                        offset:
                            consumerOffset.toString(),
                    },
                ]);

            } catch (err) {

                console.error(
                    "Consumer error:",
                    err
                );

            }

        },

    });

}