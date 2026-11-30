import { asyncHandler } from '../../util/Try_catch.js'
import { User } from  '../../models/student.js'
import shortid from 'shortid';
import Outbox from '../../models/OutBox.js'
import mongoose from 'mongoose';

import { initProducer , sendMessage} from '../../../Kafka.Home/producer/login.producer.js';


export const user_from = asyncHandler(async (req, res) => {

  const { name, email, password } = req.body;

  await sendMessage(name , email , password)


  try {


  } catch(err){

    await session.abortTransaction();
    session.endSession();
    throw err;

  }

});
