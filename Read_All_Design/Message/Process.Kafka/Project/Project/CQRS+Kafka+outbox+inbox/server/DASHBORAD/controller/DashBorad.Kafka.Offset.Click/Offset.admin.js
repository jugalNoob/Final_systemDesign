import { kafka } from "../Kafka.Client/client.js";

export async function init() {
    const admin = kafka.admin();

    try {
        await admin.connect();

        const topic = "signUp_user";
        const groupId = "signup-group";

        // 1. Topic metadata
        const metadata = await admin.fetchTopicMetadata({
            topics: [topic]
        });

        const topicData = metadata.topics.find(
            t => t.name === topic
        );

        const partitionCount = topicData.partitions.length;

        // 2. Latest broker offsets
        const brokerOffsets = await admin.fetchTopicOffsets(topic);

        // 3. Consumer committed offsets
        const consumerOffsets = await admin.fetchOffsets({
            groupId,
            topic
        });

        // 4. Combine partition information
        const partitions = brokerOffsets.map(broker => {
            const consumer = consumerOffsets.find(
                c => c.partition === broker.partition
            );

            const brokerOffset = Number(broker.offset);
            const consumerOffset = Number(consumer?.offset ?? 0);

            return {
                partition: broker.partition,
                brokerOffset,
                consumerOffset,
                lag: brokerOffset - consumerOffset
            };
        });

        const result = {
            topic,
            groupId,
            partitionCount,
            partitions
        };

        console.log(
            JSON.stringify(result, null, 2)
        );

    } catch (error) {
        console.error("❌ Admin error:", error);
        throw error;

    } finally {
        await admin.disconnect();
    }
}

init();




// {
//     topic: "signUp_user",
//     groupId: "signup-group",
//     partitionCount: 3,

//     totalLag: 60,

//     partitions: [
//         {
//             partition: 0,
//             brokerOffset: 1500,
//             consumerOffset: 1490,
//             lag: 10
//         },
//         {
//             partition: 1,
//             brokerOffset: 2100,
//             consumerOffset: 2100,
//             lag: 0
//         },
//         {
//             partition: 2,
//             brokerOffset: 1800,
//             consumerOffset: 1750,
//             lag: 50
//         }
//     ]
// }


// | Metric           | Meaning                        |
// | ---------------- | ------------------------------ |
// | `partitionCount` | Number of partitions           |
// | `brokerOffset`   | Latest offset available        |
// | `consumerOffset` | Last committed consumer offset |
// | `lag`            | Messages behind                |
// | `totalLag`       | Lag across all partitions      |
// | `groupId`        | Consumer group                 |
// | `topic`          | Kafka topic                    |
// | `partition`      | Individual partition           |
