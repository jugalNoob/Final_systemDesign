
export async function initProducer() {
  try {
    if (producer) return; 

    producer = kafka.producer({
      allowAutoTopicCreation: false,
      idempotent: true,
      maxInFlightRequests: 5,
      retry: { retries: 10 },
      compression: CompressionTypes.ZSTD,
    });

    await producer.connect();
    console.log("✅ Kafka Producer connected (signUp)");
  } catch (error) {
    console.error("❌ Kafka init error:", error.message);
  }