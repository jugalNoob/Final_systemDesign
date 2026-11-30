
const bcrypt = require('bcrypt');
const shortid = require('shortid'); // (tip: nanoid is modern alternative)
const Register = require('../module/student');
const emailQueue = require('../queues/emailQueue');



exports.register = async (req, res) => {
  try {
    const { phone, email } = req.body;

    const savedUser = await Register.create({ phone, email });

    // 🔥 SINGLE EVENT
    await eventQueue.add('user-registered', {
      email: savedUser.email,
      phone: savedUser.phone,
      userId: savedUser.shortId,
    });

    return res.json({ success: true });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false });
  }
};
