Even Better for Multiple Events

Suppose later you add:

USER_SIGNUP
ORDER_CREATED
PAYMENT_SUCCESS
NOTIFICATION_SEND

Create handlers:

handlers
│
├── userSignup.handler.js
├── orderCreated.handler.js
├── paymentSuccess.handler.js

Example:

export const handleUserSignup = async(event)=>{
   await publishUserSignup(event);
};

Then:

switch(event.eventType){

 case "USER_SIGNUP":
   await handleUserSignup(event);
   break;

 case "ORDER_CREATED":
   await handleOrderCreated(event);
   break;

}

This is closer to what you'll see in larger Node.js/Kafka systems.