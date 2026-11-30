const emailQueue = require('../queues/emailQueue');
const smsQueue = require('../queues/smsQueue');

exports.register = async (req, res) => {
  try {
    const { phone, email } = req.body;

    const savedUser = await Register.create({ phone, email });

    const userData = {
      phone: savedUser.phone,
      email: savedUser.email,
    };

    // 🔥 Send to different queues
    
    await Promise.all([
  emailQueue.add('welcome-email', { email: userData.email }, { priority: 10 }),
  emailQueue.add('email-otp', { email: userData.email }, { priority: 1 }),
  smsQueue.add('sms-otp', { phone: userData.phone }, { priority: 1 }),
]);




// 🔥 Send to different queues with Priorities
await Promise.allSettled([
  emailQueue.add(
    'welcome-email', 
    { email: userData.email }, 
    { priority: 10 } // Optional Job Options: Lower priority (not urgent)
  ), 
  
  emailQueue.add(
    'email-otp', 
    { email: userData.email }, 
    { priority: 1 }  // Optional Job Options: Highest priority (urgent!)
  ), 
  
  smsQueue.add(
    'sms-otp', 
    { phone: userData.phone }, 
    { priority: 1 }  // Optional Job Options: Highest priority (urgent!)
  )
]);



    return res.json({ success: true });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false });
  }
};
