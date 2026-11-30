// import { asyncHandler } from '../../../util/Try_catch.js'
import { otpStore } from './otpStore.js';

export const OTP_Check = (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email required" });
  }

  const otp = Math.floor(1000 + Math.random() * 9000);
  const expires = Date.now() + 5 * 60 * 10000; // 5 min

  // ✅ STORE OTP
  otpStore.set(email, { otp, expires });

  console.log("OTP:", otp);
  console.log("OTP Store:", otpStore);

  // 👉 send OTP via email here

  res.status(200).json({
    opt:otpStore,
    success: true,
    message: "OTP generated successfully"
  });
};
