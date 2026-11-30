🔁 STEP 4 — Retry Storm Simulation

When processing fails repeatedly → system overload

async function processWithRetry(data, retries = 5) {
  for (let i = 0; i < retries; i++) {
    try {
      // ❌ simulate failure
      if (Math.random() < 0.7) {
        throw new Error("Random failure");
      }

      console.log("Processed:", data);
      return;
    } catch (err) {
      console.log(`Retry ${i + 1} failed`);

      // ❌ no backoff = RETRY STORM
      await new Promise(r => setTimeout(r, 100));
    }
  }

  console.log("Dead letter queue:", data);
}

💥 What happens:
Many messages fail
All retry instantly
CPU spikes
Kafka + DB overloaded