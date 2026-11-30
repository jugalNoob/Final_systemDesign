await flow.add({
  name: "place-order",
  queueName: "main-queue",

  children: [

    {
      name: "payment",
      queueName: "payment-queue",
      data: { orderId: 1 },

      opts: {
        priority: 1
      }
    },

    {
      name: "send-email",
      queueName: "email-queue",
      data: { email },

      opts: {
        priority: 5
      }
    }

  ]
});