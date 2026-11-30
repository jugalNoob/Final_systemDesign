import mongoose from "mongoose";



export const userTokenSchema = new mongoose.Schema(
{
  token: String,
  date: {
    type: Date,
    default: Date.now
  }
},
{ _id: false });
