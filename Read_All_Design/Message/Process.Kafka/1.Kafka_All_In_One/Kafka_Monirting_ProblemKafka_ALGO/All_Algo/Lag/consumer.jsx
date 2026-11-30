import kafka from "../../client/client.js";
import Inbox from "../../models/Inbox.js";
import { User } from "../../models/student.js";
import { sendWelcomeEmail } from "../../services/email.service.js";
import { notifyClient } from "../realtime/socket.js";

let consumer;

export async function startConsumer() {
  consumer = kafka.consumer({ groupId: "signup-email-group" });

  await consumer.connect();
  await consumer.subscribe({
    topic: "signUp_user",
    fromBeginning: false,
  });

  await consumer.run({
    autoCommit: false,

    eachMessage: async ({ topic, partition, message }) => {
      const data = JSON.parse(message.value.toString());

      try {
        // 🔥 1. Idempotency (atomic lock)
        await Inbox.create({ eventId: data.eventId });

        // 🔥 2. Business logic
        await sendWelcomeEmail(data.payload.email);

        await User.updateOne(
          { email: data.payload.email },
          { $set: { signupStatus: "COMPLETED" } }
        );

        // 🔥 3. Real-time notification
        await notifyClient(data.payload.email, {
          type: "SIGNUP_SUCCESS",
          message: "Signup completed successfully",
        });

        console.log("Processed:", data.eventId);

        // 🔥 4. Commit only after success
        await consumer.commitOffsets([
          {
            topic,
            partition,
            offset: (Number(message.offset) + 1).toString(),
          },
        ]);

      } catch (err) {
        if (err.code === 11000) {
          console.log("Duplicate skipped:", data.eventId);
        } else {
          console.error("Consumer error:", err);
          throw err;
        }
      }
    },
  });
}
