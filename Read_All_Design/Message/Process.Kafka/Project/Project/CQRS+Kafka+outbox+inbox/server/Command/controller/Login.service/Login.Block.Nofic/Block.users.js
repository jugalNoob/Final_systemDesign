import redisClient from "../../../../config/redis.connect/connect.js";
import nodemailer from "nodemailer";

async function processQueue() {

    while (true) {
  const job = await redisClient.rPop("blockuser");

  if (!job) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    continue;
  }

  try {
    const data = JSON.parse(job);

      // Get email from queue data
            const email = data.email;


   // Create transporter
            const transporter =
                nodemailer.createTransport({
                    service: "gmail",
                    auth: {
                        user: "sjugal126@gmail.com",
                        pass: " mpbi augw sdpv pgbx"
                    }
                });




     const mailOptions = {
                from: "xxxx@gmail.com",
                to: email,
                subject: "Account Notification",
  html: `
        <p>Hi <strong>${data.email}</strong>,</p>
        <p>${data.message}</p>
        <p>Your account has been temporarily blocked.</p>
      `
            };

  await transporter.sendMail(mailOptions);

           

    console.log(`✅ Block notification sent to ${data.email}`);

  } catch (error) {
    console.error("❌ Queue processing error:", error);
  }
}
}

processQueue();
