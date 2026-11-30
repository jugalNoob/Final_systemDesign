// 🟢 2. ProcessedEvent Schema (Exactly-once)


import mongoose from "mongoose";

const processedEventSchema = new mongoose.Schema({
  eventId: {
    type: String,
    unique: true, // 🔥 prevents duplicates
  },
  processedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("ProcessedEvent", processedEventSchema);