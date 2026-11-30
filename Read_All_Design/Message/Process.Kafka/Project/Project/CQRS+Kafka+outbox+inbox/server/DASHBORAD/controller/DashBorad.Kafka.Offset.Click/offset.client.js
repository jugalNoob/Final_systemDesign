import { init } from "../DashBorad.Kafka.Offset.Click/Offset.admin.js";

const test = async (req, res) => {

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    res.flushHeaders?.();

    const sendKafkaStats = async () => {

        try {

            const result = await init();

            res.write(
                `data: ${JSON.stringify(result)}\n\n`
            );

        } catch (error) {

            res.write(
                `event: error\n`
            );

            res.write(
                `data: ${JSON.stringify({
                    message: error.message
                })}\n\n`
            );
        }
    };

    // Send immediately
    await sendKafkaStats();

    // Then every 2 seconds
    const interval = setInterval(
        sendKafkaStats,
        2000
    );

    // Browser disconnected
    req.on("close", () => {

        clearInterval(interval);

        console.log("❌ SSE client disconnected");

        res.end();
    });
};



// const eventSource = new EventSource(
//     "http://localhost:5000/kafka/stats"
// );

// eventSource.onmessage = (event) => {

//     const data = JSON.parse(event.data);

//     console.log("Kafka stats:", data);

// };