import redis from "../../../Redis/redisClient.js";

export const LoginVerfyOtp = async (req, res) => {
  try {
    const {  otp } = req.body;

    if ( !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    // 1️⃣ Get OTP from Redis
    const storedOtp = await redis.get(`otp:${otp}`);

    if (!storedOtp) {
      return res.status(400).json({
        success: false,
        message: "OTP expired or invalid",
      });
    }

    // 2️⃣ Verify OTP
    if (Number(storedOtp) !== Number(otp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // 3️⃣ OTP is valid → delete it (VERY IMPORTANT)
    await redis.del(`otp:${email}`);

    // 4️⃣ Continue login flow
    return res.status(200).json({
      success: true,
      message: "OTP verified successfully",
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
