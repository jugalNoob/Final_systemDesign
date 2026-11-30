import mongoose from "mongoose";

const outboxSchema = new mongoose.Schema(
  {
    eventType: String,
    payload: Object,

    status: {
      type: String,
      enum: ["PENDING", "PROCESSING", "SENT", "FAILED"],
      default: "PENDING",
    },

    retryCount: { type: Number, default: 0 },

    nextRetryAt: { type: Date, default: Date.now },

    processAt: { type: Date, default: Date.now }, // ✅ FIXED (no Kafka delay logic)
  },
  { timestamps: true }
);

export let outbox = mongoose.model("Outbox", outboxSchema);
