 import mongoose from "mongoose";
import User from "./user.js";
import Outbox from "./post.js"; // Outbox model

export const userpost = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const { name, email } = req.body;

   


 await Outbox.create(
  [
    {
      eventType: "USER_SIGNUP",
      payload: {
        name,
        email,
      },

      status: "PENDING",
    },
  ],
  
  {
    session,
    writeConcern: {
      w: "majority",
      wtimeout: 5000,
    },
  }
);


    // 3. Commit Transaction
    await session.commitTransaction();

    res.status(200).json({
      message: "User created + Outbox event stored",
      user: user[0],
    });
  } catch (error) {
    // 4. Rollback if error
    await session.abortTransaction();

    res.status(500).json({
      error: error.message,
    });
  } finally {
    session.endSession();
  }
};
