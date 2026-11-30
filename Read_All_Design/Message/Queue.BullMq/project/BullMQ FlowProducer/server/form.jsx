🔹 2️⃣ API (register user)
controllers/register.js

🔹 2️⃣ API (register user)
controllers/register.js
const Register = require('../module/student');
const { FlowProducer } = require('bullmq');

const flow = new FlowProducer({ connection: require('../queues/redisConnection') });

exports.register = async (req, res) => {
  try {
    const { phone, email } = req.body;

    if (!phone || !email) return res.status(400).json({ success: false, message: 'Missing fields' });

    const existingUser = await Register.findOne({ email });
    if (existingUser) return res.status(400).json({ success: false, message: 'Email already in use' });

    const savedUser = await Register.create({ phone, email });

    const userData = { phone: savedUser.phone, email: savedUser.email, shortId: savedUser.shortId };

    // 🔥 Add parent job → fan-out to multiple queues
    await flow.add({
      name: 'user-registered',
      queueName: 'userQueue', // parent queue
      data: userData,
      children: [
        { name: 'welcome-email', queueName: 'emailQueue', data: userData, opts: { priority: 10 } },
        { name: 'email-otp', queueName: 'emailQueue', data: userData, opts: { priority: 1 } },
        { name: 'sms-otp', queueName: 'smsQueue', data: userData, opts: { priority: 1 } },
      ],
    });

    return res.status(201).json({ success: true, message: 'User registered and fan-out jobs queued', userId: savedUser.shortId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
