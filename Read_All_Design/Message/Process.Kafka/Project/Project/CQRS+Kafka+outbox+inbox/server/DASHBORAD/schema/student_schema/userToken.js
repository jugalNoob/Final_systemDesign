  import mongoose from "mongoose";

  
  
  import jwt from 'jsonwebtoken';

const secretKey = 'jhdscukhfvehihuifvdhifvdhiuyifvdiuhvfdygugvfdyufvdg';

export const userTokenSchema = new mongoose.Schema(
{
  token: String,
  date: {
    type: Date,
    default: Date.now
  }
},
{ _id: false });
