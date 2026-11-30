import mongoose from "mongoose";

const inboxSchema = new mongoose.Schema({
  eventId: {
    type: String,
    unique: true,   // THIS IS CRITICAL
  },
  processedAt: {
    type: Date,
    default: Date.now,
  }
});


inboxSchema.index(
  { processedAt: 1 },
  { expireAfterSeconds: 604800 } // 7 days
);



export default mongoose.model("Inbox", inboxSchema);
