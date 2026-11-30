import mongoose from "mongoose";


export const loginAttemptUserSchema = new mongoose.Schema(
  {
   loginAttempts: {
      type: Number,
      default: 0
    },

    blockedUntil: {
      type: Date,
      default: null
    },

    process: {
      type: String,
      enum: ["PENDING", "BLOCKED" ,  "ERROR", "COMPLETED"],
      default: "PENDING"
    },

    status: {
      type: String,
      enum: ["INACTIVE", "ACTIVE"],
      default: "INACTIVE"
    },

    updateCount: {
      type: Number,
      default: 0
    }
  },
  { _id: false }
);
