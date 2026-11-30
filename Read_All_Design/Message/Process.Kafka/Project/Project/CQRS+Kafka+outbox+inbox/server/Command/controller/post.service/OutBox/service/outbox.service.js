import {outbox} from '../../../../schema/outBox/1.outbox.js'
import { publishUserSignup } from "./kafka.service.js";

export const processEvent = async (event) => {

  switch (event.eventType) {

    case "USER_SIGNUP":

      await publishUserSignup(event);

      break;

    default:

      console.log(
        `Unknown event type: ${event.eventType}`
      );
  }

};