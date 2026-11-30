import mongoose from "mongoose";
import { outbox } from '../../../schema/outBox/1.outbox.js';
import {  User } from '../../../schema/student_schema/main_student.js';

export const createUserService = async (data) => {

  const session = await mongoose.startSession();

  try {

    session.startTransaction();

    const user = await  User.create(
      [data],
      { session }
    );

    await outbox.create(
      [{
        eventType: "USER_SIGNUP",
        eventId: new mongoose.Types.ObjectId(),   // ✅ IMPORTANT
        payload: {
          userId: user[0]._id,
          email: user[0].email
        },
        status: "PENDING",
        retryCount: 0
      }],
      { session }
    );

    await session.commitTransaction();

    return user[0];

  } catch (err) {

    await session.abortTransaction();
    throw err;

  } finally {
    await session.endSession();
  }
};