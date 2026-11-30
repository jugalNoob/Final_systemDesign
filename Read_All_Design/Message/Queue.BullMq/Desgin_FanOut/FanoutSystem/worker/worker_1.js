const { Worker } = require('bullmq');

const worker = new Worker('eventQueue', async (job) => {

  switch (job.name) {

    case 'user-registered':

      // 🔥 FAN-OUT HAPPENS HERE
      await Promise.all([
        emailQueue.add('send-welcome-email', {
          email: job.data.email,
        }),

        smsQueue.add('send-welcome-sms', {
          phone: job.data.phone,
        }),

        notificationQueue.add('push-notification', {
          userId: job.data.userId,
        })
      ]);

      break;

    default:
      console.log('Unknown event');
  }




}, { connection });




case 'user-registered':
  console.log(`Fanning out events for user ${job.data.userId}`);

  // Use Promise.allSettled so one failure doesn't stop the others,
  // OR handle them sequentially with individual try/catches.
  try { await emailQueue.add('send-welcome-email', { email: job.data.email }); } 
  catch (e) { console.error('Failed to queue email', e); }

  try { await smsQueue.add('send-welcome-sms', { phone: job.data.phone }); } 
  catch (e) { console.error('Failed to queue SMS', e); }

  try { await notificationQueue.add('push-notification', { userId: job.data.userId }); } 
  catch (e) { console.error('Failed to queue push notification', e); }

  break;