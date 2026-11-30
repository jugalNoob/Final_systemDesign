import {User} from 
"../../../Command/schema/student_schema/main_student.js"
import argon2 from 
'argon2'

import redisClient from 
'../../../config/redis.connect/connect.js';


export const user_get = async (req, res) => {
  try {
    const {  email ,password } = req.body;



    // 1️⃣ Validation
    if ( !email  || !password  ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    




    // 2️⃣ Prevent duplicate email
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }



    /// Timer Check In login System 
  
        if (
    existingUser.loginAttempt.blockedUntil &&
    existingUser.loginAttempt.blockedUntil > new Date()
) {
      /// send t redis queue ::::::::::::::::::::: 
  await redisClient.lPush(
    "blockuser",
    JSON.stringify({
      email:  existingUser.email,
      type: "BLOCKED",
      message: "User is blocked. Try again later.",
      time: new Date().toISOString(),
    })
  );

    return res.status(403).json({
        error: "Account is temporarily blocked"
    });
}


// Bcrypt  :::::::::::::::::::::::::::::::::
  
      const isMatch = await argon2.verify(existingUser.password, password);

if (!isMatch) {
  existingUser.loginAttempt.loginAttempts += 1;
 existingUser.loginAttempt.updateCount += 1;
  if (existingUser.loginAttempt.loginAttempts >= 7) {
    existingUser.loginAttempt.status = "INACTIVE";
    existingUser.loginAttempt.process = "BLOCKED";
    existingUser.loginAttempt.blockedUntil =
      new Date(Date.now() + 10 * 60 * 1000);
  }

  await existingUser.save();

  return res.status(401).json({
    error: "Incorrect password",
    attempts: existingUser.usersupdate.loginAttempts
  });
}




    

// successfully Login :::::::::::::::::::::::::


  await redisClient.lPush(
    "loginsuccessfully",
    JSON.stringify({
      email: existingUser.email,
      type: "completed",
      message: "Account created successfully",
      time: new Date().toISOString(),
    })
  );

    // 5️⃣ Secure response
    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: {
        email: existingUser.email,
      },
    });


  } catch (error) {
    console.error("User creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
