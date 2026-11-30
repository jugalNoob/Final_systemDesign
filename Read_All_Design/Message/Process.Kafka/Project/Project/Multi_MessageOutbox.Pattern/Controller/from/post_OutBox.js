import mongoose from "mongoose";
import { User } from "../../models/student.js";
import Outbox from "../../models/OutBox.js";
import { asyncHandler } from "../../util/Try_catch.js";

export const user_from = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const user = await User.create(
      [{ name, email, password }],
      { session }
    );

    await Outbox.create(
      [{
        eventType: "USER_SIGNUP",
        payload: {
          userId: user[0]._id,
          email: user[0].email,
        },
        status: "PENDING",
        retryCount: 0,
        processAt: new Date(), // ready immediately
      }],
      { session }
    );

    await session.commitTransaction();

    res.json({
      success: true,
      message: "User created + event queued",
    });

  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
});
