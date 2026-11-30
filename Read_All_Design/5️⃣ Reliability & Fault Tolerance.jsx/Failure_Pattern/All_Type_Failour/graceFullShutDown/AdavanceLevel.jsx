  🚀 Production-ready version (Node.js)

  
const server = app.listen(port, () => {
  console.log(`Server running on ${port}`);
});

const shutdown = async () => {
  console.log("Graceful shutdown started...");

  // 1. Stop accepting new requests
  server.close(async () => {
    console.log("HTTP server closed");

    try {
      // 2. Close DB (Mongo example)
      // await mongoose.disconnect();

      // 3. Close Redis
      // await redisClient.quit();

      // 4. Stop Kafka consumer
      // await consumer.disconnect();

      console.log("All connections closed");
      process.exit(0);
    } catch (err) {
      console.error("Shutdown error:", err);
      process.exit(1);
    }
  });

  // safety timeout
  setTimeout(() => {
    console.log("Force shutdown");
    process.exit(1);
  }, 10000);
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown); // Ctrl + C local

🧠 Why this is important for your project

If you are building:

real-time analytics
Kafka system
Redis caching
Socket.io dashboard

👉 This is MUST-HAVE in production design

🔥 Interview advantage (VERY IMPORTANT)

If you add this in your project, you can say:

“I implemented graceful shutdown to properly handle SIGTERM signals, ensuring all Kafka consumers, database connections, and HTTP servers close safely without data loss.”

👉 This instantly puts you above basic candidates

💡 Real-world companies use this because:
Kubernetes kills pods anytime
AWS autoscaling stops servers
Deployments restart apps frequently

Without graceful shutdown:
❌ data loss
❌ broken requests
❌ zombie connections

🚀 Final answer

✔ Yes, use it in your project
✔ But include DB + Kafka + Redis cleanup
✔ Add SIGINT + SIGTERM handling