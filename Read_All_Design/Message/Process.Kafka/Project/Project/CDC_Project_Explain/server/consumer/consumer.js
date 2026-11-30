const { Kafka } = require("kafkajs");
const { MongoClient } = require("mongodb");

const kafka = new Kafka({
    clientId: "mongo-sync-service",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
    groupId: "mongo-sync-group"
});

const mongo = new MongoClient(
    "mongodb://localhost:27017"
);

async function start() {

    await mongo.connect();

    const db = mongo.db("ecommerce");

    const users = db.collection("users");

    await consumer.connect();

    await consumer.subscribe({
        topic: "mysql.ecommerce.users",
        fromBeginning: true
    });

    await consumer.run({

        eachMessage: async ({ message }) => {

            const event = JSON.parse(
                message.value.toString()
            );

            console.log("CDC EVENT:");
            console.log(event);

            const data = event.after;

            if (event.op === "c") {

                await users.insertOne({
                    userId: data.id,
                    name: data.name,
                    email: data.email
                });

            }

            if (event.op === "u") {

                await users.updateOne(
                    { userId: data.id },
                    {
                        $set: {
                            name: data.name,
                            email: data.email
                        }
                    }
                );

            }

            if (event.op === "d") {

                await users.deleteOne({
                    userId: event.before.id
                });

            }

        }

    });
}

start();