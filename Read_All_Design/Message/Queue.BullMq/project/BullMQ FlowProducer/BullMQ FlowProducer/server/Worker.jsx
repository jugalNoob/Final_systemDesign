// Worker for Step 1
new Worker('validateQueue', async job => {
  console.log(`Validating order ${job.data.orderId}`);
  return { validated: true };
}, { connection });

// Worker for Step 2
new Worker('paymentQueue', async job => {
  console.log(`Processing payment for order ${job.data.orderId}`);
  if (job.data.amount <= 0) throw new Error("Invalid amount");
  return { paid: true };
}, { connection });

// Worker for Step 3
new Worker('emailQueue', async job => {
  console.log(`Sending email for order ${job.data.orderId}`);
  return { emailSent: true };
}, { connection });