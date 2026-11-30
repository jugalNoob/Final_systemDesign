import Inbox from "../models/Inbox.js";

await consumer.run({
  autoCommit: false,
  eachMessage: async ({ topic, partition, message }) => {

    const value = message.value?.toString();
    const data = JSON.parse(value);

    try {
      // 1️⃣ Try inserting eventId into inbox
      await Inbox.create({ eventId: data.eventId });

      // 2️⃣ If insert succeeds → process business logic
      await sendWelcomeEmail(data.email);

      console.log("✅ Processed successfully");

    } catch (err) {

      if (err.code === 11000) {
        console.log("⚠ Duplicate message skipped");
      } else {
        throw err;
      }
    }

    // 3️⃣ Commit offset
    await consumer.commitOffsets([
      {
        topic,
        partition,
        offset: (Number(message.offset) + 1).toString(),
      },
    ]);
  },
});
