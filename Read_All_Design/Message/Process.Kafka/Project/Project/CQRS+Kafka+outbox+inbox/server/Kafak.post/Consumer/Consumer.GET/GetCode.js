// Consumer/signupConsumer.js
// import redisClient  from
//  '../../../config/redis.connect/connect.js'

import { kafka } from 
"../../../config/Kafka.Client/client.js";

import { expotional }
    from "../Retry_Fn/retry.js";

import {
    sendToDLQ,
    initDLQProducer
} from "../Consumer.DQL/dlq.js";

import {
    createInbox
} from "../Consumer.DataSave/Mongodb.data.js";

// import {
//     createUserService
// } from "../Consumer.DataSave/User.service.js";

import { connectMongo  }
    from "../../../config/Mongodb.connect/db.js";


let consumer;


async function initConsumer() {

    // Initialize DLQ producer
    await initDLQProducer();


    consumer = kafka.consumer({
        groupId: "signup-group"
    });


    await consumer.connect();
        await  connectMongo ();

    console.log(
        "✅ Consumer connected"
    );


    await consumer.subscribe({

        topic: "signUp_user",

        fromBeginning: true

    });


    await consumer.run({

        eachMessage: async ({
            topic,
            partition,
            message
        }) => {

            const key =
                message.key?.toString();

            const value =
                message.value?.toString();


            try {

                console.log(
                    "📩 Kafka message:",
                    {
                        topic,
                        partition,
                        offset: message.offset,
                        key
                    }
                );


                // -------------------------
                // 1. Validate message
                // -------------------------

                if (!value) {

                    throw new Error(
                        "Empty Kafka message"
                    );

                }


                const data =
                    JSON.parse(value);


                console.log(
                    "📥 Received:",
                    data
                );


                // -------------------------
                // 2. Validate eventId
                // -------------------------

                if (!data.eventId) {

                    throw new Error(
                        "eventId missing"
                    );

                }


                // -------------------------
                // 3. Validate email
                // -------------------------

                if (!data?.payload?.email) {

                    throw new Error(
                        "Email missing"
                    );

                }


                // -------------------------
                // 4. Inbox
                // -------------------------

                const isNewEvent =
                    await createInbox(
                        data.eventId
                    );

                    console.log(isNewEvent )

                // Duplicate event
                if (!isNewEvent) {

                    console.log(
                        "♻️ Duplicate event skipped:",
                        data.eventId
                    );

                    return;
                }


                // -------------------------
                // 5. Create User
                // -------------------------

            
   

                // -------------------------
                // 6. Redis Pub/Sub
                // -------------------------

                // await publishSignup({

                //     eventId:
                //         data.eventId,

                //     type:
                //         "SIGNUP_SUCCESS",

                //     data: {
                //         email:
                //             data.payload.email
                //     }

                // });


                console.log(
                    "🎉 Signup processing completed"
                );

            } catch (error) {

                console.error(
                    "❌ Processing failed:",
                    error.message
                );


                // -------------------------
                // 7. Send to DLQ
                // -------------------------

                try {

                    await sendToDLQ(

                        topic,

                        key,

                        value,

                        error

                    );

                } catch (dlqError) {

                    console.error(
                        "❌ DLQ error:",
                        dlqError.message
                    );

                }

            }

        }

    });

}


process.on(
    "SIGINT",
    async () => {

        if (consumer) {

            await consumer.disconnect();

            console.log(
                "🛑 Consumer disconnected"
            );

        }

        process.exit(0);

    }
);


const startConsumer =
    expotional(initConsumer);


startConsumer().catch(
    error => {

        console.error(
            "❌ Consumer startup failed:",
            error
        );

    }
);