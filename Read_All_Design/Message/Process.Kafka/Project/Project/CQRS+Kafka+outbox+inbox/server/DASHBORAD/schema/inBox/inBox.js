import mongoose from "mongoose";

const inboxSchema = new mongoose.Schema({
    eventId: {
        type: String,
        unique: true,
        required: true
    },

    processedAt: {
        type: Date,
        default: Date.now
    }
});

inboxSchema.index(
    { processedAt: 1 },
    {
        expireAfterSeconds: 604800
    }
);

export const inbox = mongoose.model(
    "Mean",
    inboxSchema
);