import {  sendMessage} from "../../../../../Kafak.post/Producer/Prodcuer.SendMess/Message.js";

export const publishUserSignup = async (event) => {

  await sendMessage(
    "signUp_user",
    {
      eventId: event._id.toString(),
      eventType: event.eventType,
      payload: event.payload,
    }
  );

};