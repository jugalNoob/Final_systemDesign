🧠 OTP Example (why you thought that)

OTP flow:

User login →
generate OTP →
send SMS/email


👉 This definitely needs reliability

So companies use:

Kafka
Outbox
⚠️ But SAME applies to signup

If signup triggers:

welcome email 📧
analytics 📊
notifications 🔔

👉 Then signup ALSO needs outbox