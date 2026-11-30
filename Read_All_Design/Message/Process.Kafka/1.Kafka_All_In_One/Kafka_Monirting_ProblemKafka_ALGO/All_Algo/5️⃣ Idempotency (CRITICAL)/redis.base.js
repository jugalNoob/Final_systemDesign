🔥 1️⃣ Idempotency Key Strategy

Client must send:

Idempotency-Key: unique-request-id

Example:

signup-12345
⚡ 2️⃣ Redis Setup
import Redis from "ioredis";

const redis = new Redis({
  host: "localhost",
  port: 6379,
});
🧠 3️⃣ Updated API with Idempotency

Now integrate into your code:

export const user_from = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const idemKey = req.headers["idempotency-key"];

  if (!idemKey) {
    return res.status(400).json({ error: "Idempotency-Key required" });
  }

  // 🔥 Check Redis first
  const existing = await redis.get(idemKey);

  if (existing) {
    return res.json(JSON.parse(existing)); // return same response
  }

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const user = await User.create(
      [{ name, email, password }],
      { session }
    );

    await Outbox.create(
      [{
        eventType: "USER_SIGNUP",
        payload: {
          userId: user[0]._id,
          email: user[0].email,
        },
        status: "PENDING",
        retryCount: 0,
        processAt: new Date(),
      }],
      { session }
    );

    await session.commitTransaction();

    const response = {
      success: true,
      message: "User created + event queued",
    };

    // 🔥 Save result in Redis (TTL important)
    await redis.set(idemKey, JSON.stringify(response), "EX", 60 * 10);

    res.json(response);

  } catch (err) {
    await session.abortTransaction();
    throw err;
  } finally {
    session.endSession();
  }
});