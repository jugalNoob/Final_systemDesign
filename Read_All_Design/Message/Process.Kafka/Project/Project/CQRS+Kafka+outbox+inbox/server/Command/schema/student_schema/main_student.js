import mongoose from "mongoose";
  import jwt from 'jsonwebtoken';
  const secretKey = 'jhdscukhfvehihuifvdhifvdhiuyifvdiuhvfdygugvfdyufvdg';

import {updateUserSchema } from './updateUser.js'
// import { userTokenSchema } from './userToken.js'
import {loginAttemptUserSchema} from './loginAttempt.js'

// This Plugin  ---------------------------------->>

  import { jwtPlugin } from '../plugin/AcessToken/AccessToken.js';
  import {referhjwtPlugin} from '../plugin/ReferhToken/referhToken.js'
  import {  hashPassword} from  '../plugin/passwordGenerated/passwordHash.js'
  // import { PostNofication } from './plugin/Post_Notfication/Post_send.js';
  // import {AdminTokens} from './plugin/MainAdmin/mainAdmin.js'
  
  
  


const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    },


    Admin:{
  isAdmin: { type: Boolean, default: false },
  tokens: [{ token: String, date: { type: Date, default: Date.now } }],
  },

    tokens: [
      {
        token: { type: String },
        date: { type: Date, default: Date.now }
      }
    ],

    refreshTokens: [
      {
        token: { type: String },
        date: { type: Date, default: Date.now }
      }
    ],
    formSubmitTime: {
      type: Date,
      default: Date.now
    },

   usersupdate: {
    type: updateUserSchema,
    default: () => ({})
},

// mainusertoken: {
//   type: userTokenSchema,
//   default: () => ({})
// },

loginAttempt:{
  type:loginAttemptUserSchema,
  default:()=>({})
}
,

    lastUpdateDate: {
      type: Date,
      default: null
    },

     yearOld: { 
      type: Number,
      default:0
    },

   
  },
  {
    optimisticConcurrency: true,
    versionKey: "__v"
  }
);

userSchema.plugin(jwtPlugin);
userSchema.plugin(referhjwtPlugin)
userSchema.plugin(hashPassword);
// userSchema.plugin(PostNofication );
// userSchema.plugin(AdminTokens)


export const User = mongoose.model("Live", userSchema);
