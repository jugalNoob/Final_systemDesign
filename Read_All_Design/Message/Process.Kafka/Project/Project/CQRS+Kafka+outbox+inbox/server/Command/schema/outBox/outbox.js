import mongoose from "mongoose";

const outboxSchema = new mongoose.Schema(
  {
    eventType: {
      type: String,
      required: true
    },

    payload: {
      type: Object,
      required: true
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "PROCESSING",
        "SENT"
      ],
      default: "PENDING"
    },

    retryCount: {
      type: Number,
      default: 0
    },

    processingStartedAt: {
      type: Date
    },

    processedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);


export const outbox=new mongoose.model(
"Outboxes", outboxSchema
);
