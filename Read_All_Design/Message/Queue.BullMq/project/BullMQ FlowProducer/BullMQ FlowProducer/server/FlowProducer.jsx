// Create Flow (Step Function)
const flowProducer = new FlowProducer({ connection });

async function createOrderFlow() {
  await flowProducer.add({
    name: 'orderFlow',  // Parent job
    queueName: 'validateQueue',
    data: { orderId: 123, amount: 50 },
    children: [
      {
        name: 'paymentStep',
        queueName: 'paymentQueue',
        data: { orderId: 123, amount: 50 },
        children: [
          {
            name: 'emailStep',
            queueName: 'emailQueue',
            data: { orderId: 123 },
          }
        ]
      }
    ]
  });

  console.log('Order flow created!');
}

createOrderFlow();