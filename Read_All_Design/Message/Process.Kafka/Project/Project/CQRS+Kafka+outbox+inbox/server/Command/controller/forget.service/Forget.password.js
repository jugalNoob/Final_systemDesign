import { User } from "../../schema/student_schema/main_student.js";
import argon2 from "argon2";

export const advance_update = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check account block
    if (
      user.usersupdate?.blockedUntil &&
      user.usersupdate.blockedUntil > new Date()
    ) {
      return res.status(403).json({
        success: false,
        message: "User is blocked. Try again later.",
      });
    }

    // Check old password
    const isSamePassword = await argon2.verify(
      user.password,
      password
    );

    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        message: "New password must be different from old password",
      });
    }

    // Hash new password
    const hashedPassword = await argon2.hash(password);

   const updatedUser = await User.findOneAndUpdate(
  {
    email,
    __v: user.__v,
  },
  {
    $set: {
      password: hashedPassword,
      lastUpdateDate: new Date(),
      // Password update state
      "usersupdate.status": "ACTIVE",
      "usersupdate.process": "COMPLETED",

      // Reset LOGIN attempt counter
      "loginAttempt.loginAttempts": 0,
"loginAttempt.blockedUntil": null,
"loginAttempt.process": "COMPLETED",
"loginAttempt.status": "ACTIVE"
    },

    $inc: {
      "usersupdate.updateCount": 1,
      __v: 1,
    },
  },
  {
    new: true,
  }
);




    // Another request modified the user
    if (!updatedUser) {
      return res.status(409).json({
        success: false,
        message:
          "Conflict detected. Data was modified by another request. Please retry.",
      });
    }

    console.log("Updated user:", updatedUser._id);

    // Block after 3 password updates
    if (updatedUser.usersupdate.updateCount >= 3) {
      const blockedUntil = new Date(
        Date.now() + 24 * 60 * 60 * 1000
      );

      await User.updateOne(
        {
          _id: updatedUser._id,
        },
        {
          $set: {
            "usersupdate.blockedUntil": blockedUntil,
       

          },
        }
      );

      


      return res.status(403).json({
        success: false,
        message: "Account blocked for 24 hours.",
      });
    }

   return res.status(200).json({
  success: true,
  message: "Password updated successfully",
  user: {
    email: updatedUser.email,
    version: updatedUser.__v,
    updateCount: updatedUser.usersupdate.updateCount,
    loginAttempts: updatedUser.loginAttempt.loginAttempts
  }
});

  } catch (error) {
    console.error("Update Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};