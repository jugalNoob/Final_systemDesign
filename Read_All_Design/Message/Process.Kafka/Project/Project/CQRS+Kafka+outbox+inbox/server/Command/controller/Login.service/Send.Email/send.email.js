import redisClient from "../../../../config/redis.connect/connect.js";
import nodemailer from "nodemailer";

async function processQueue() {

    while (true) {

        const job = await redisClient.rPop("loginsuccessfully");

        if (!job) {
            await new Promise(resolve => setTimeout(resolve, 1000));
            continue;
        }

        try {

            const data = JSON.parse(job);

            console.log("Processing:", data);

            // Get email from queue data
            const email = data.email;

            // Generate OTP
            const otp = Math.floor(
                1000 + Math.random() * 9000
            );

            // 5 minutes
            const expires =
                Date.now() + 5 * 60 * 1000;


            // Store OTP in Redis
            await redisClient.set(
                `otp:${email}`,
                otp,
                "EX",
                300
            );

            console.log(
                `OTP stored for ${email}: ${otp}`
            );


            // Create transporter
            const transporter =
                nodemailer.createTransport({
                    service: "gmail",
                    auth: {
                        user: "sjugal126@gmail.com",
                        pass: " mpbi augw sdpv pgbx"
                    }
                });


            // Email
            const mailOptions = {
                from: "xxxx@gmail.com",
                to: email,
                subject: "Account Notification",

                html: `
                    <p>
                        Hi <strong>${email}</strong>,
                    </p>

                    <p>
                        ${data.message}
                    </p>

                    <p>
                        Your OTP is:
                        <b>${otp}</b>
                    </p>

                    <p>
                        OTP expires in 5 minutes.
                    </p>

                    <p>
                        Time: ${data.time}
                    </p>
                `
            };


            await transporter.sendMail(mailOptions);

            console.log(
                `✅ Email sent to ${email}`
            );


            // Publish event for SSE
            await redisClient.publish(
                "login:notification",
                JSON.stringify({
                    email,
                    type: "email_sent",
                    message: "OTP email sent successfully",
                    time: new Date().toISOString()
                })
            );


        } catch (error) {

            console.error(
                "❌ Queue processing error:",
                error
            );

        }
    }
}

processQueue();


// "mpbi augw sdpv pgbx"

// async function processQueue(req,res) {
//     let rang=await redisClient.lRange('loginsuccessfully',0,-1)
// const data = JSON.parse(rang[0]);
// console.log(data.email);
// }
// processQueue()