new Worker("payment-queue", async (job) => {

   const paymentSuccess = true;

   if(!paymentSuccess){
      throw new Error("payment failed");
   }

   await emailQueue.add("send-email", {
      email: job.data.email
   });

   await invoiceQueue.add("invoice", {
      orderId: job.data.orderId
   });

});





await flow.add({
  name: "place-order",
  queueName: "main-queue",

  children: [

    {
      name: "payment",
      queueName: "payment-queue"
    },

    {
      name: "send-email",
      queueName: "email-queue"
    }

  ]
});