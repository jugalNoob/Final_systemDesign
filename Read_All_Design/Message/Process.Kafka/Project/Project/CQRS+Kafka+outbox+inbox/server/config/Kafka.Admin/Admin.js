import { kafka } from "../Kafka.Client/client.js";

export async function init() {
    const admin = kafka.admin();

    try {
        await admin.connect();

     let result=   await admin.createTopics({
            topics: [
                {
                    topic: "signUp_user",
                    numPartitions: 3,
                    replicationFactor: 1,
                    configEntries: [
                        {
                            name: "retention.ms",
                            value: "604800000"
                        }
                    ]
                }
            ]
        });

        console.log("✅ Topics created" , result);


        const metadata = await admin.fetchTopicMetadata({
    topics: ["signUp_user"]
});

console.log(
    metadata.topics[0].partitions.length
);

// const offsets = await admin.fetchTopicOffsets("signUp_user");

// console.log(offsets);

const offsets = await admin.fetchOffsets({
    groupId: "signup-group",
    topic: "signUp_user"
});

console.log(offsets);

    } catch (error) {
        console.error("❌ Admin error:", error);

        throw error;

    } finally {
        await admin.disconnect();
    }
}


init()

