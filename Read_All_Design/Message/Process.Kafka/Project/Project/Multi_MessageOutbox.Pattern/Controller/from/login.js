import { asyncHandler } from '../../util/Try_catch.js'
import { User } from  '../../models/student.js'
import shortid from 'shortid';
import argon2 from 'argon2'
import Outbox from '../../models/OutBox.js'
import mongoose from 'mongoose';
import emailQueue from '../../queues/sendMail_queue.js' 



export const login_user = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const session = await mongoose.startSession();
    session.startTransaction();

  // 1️⃣ Basic validation
  if (!email || !password) {
    return res.status(422).json({
      success: false,
      message: "Please provide email and password"
    });
  }

  // 2️⃣ Check if user exists login use
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password"
    });
  }


      const isMatch=await argon2.verify( user.password,password)
    if (!isMatch) {
      return res.status(422).json({ error: "Invalid email or password" });
    }


    // 3️⃣ Generate token
  const accessToken = await user.generateAccessToken();

  const refreshToken = await user.generateRefreshToken();




   // 6️⃣ Set cookies  temporary accesse Token
    res.cookie("accessToken",  accessToken , {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      expires: new Date(Date.now() + 200 * 60 * 1000), // 15 mins
    });

    
    

   // 6️⃣ 
   // 6️⃣ Set cookies permanent TOKEN 
    res.cookie("refreshToken",  refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      expires: new Date(Date.now() + 200 * 60 * 10000), // 15 mins
    });



        // 2️⃣ Create Outbox Event
      await Outbox.create([{
  eventType: "SEND_WELCOME_EMAIL",  // ✅ correct
  payload: { email , password }
}], { session });

        await session.commitTransaction();
        session.endSession();

    //  await emailQueue.add("send-welcome-email", {
         
    //         email,
    
    //       });



  // 5️⃣ Send response
  return res.status(200).json({
    success: true,
    message: "Login successful",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      password:user.password

    },
    accessToken,
    refreshToken


  });
});
