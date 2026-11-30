import { asyncHandler } from '../../util/Try_catch.js';
import redisClient from '../../config/redisClient.js';

export const DashBorad = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  // 1️⃣ Check cache first
  const cacheKey = `dashboard:${userId}`;
  const cachedData = await redisClient.get(cacheKey);

  if (cachedData) {
    console.log('✅ Dashboard cache hit');
    return res.status(200).json(JSON.parse(cachedData));
  }

  // 2️⃣ If no cache, fetch data from DB
  const data = {
    success: true,
    message: "Welcome to Dashboard",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
    },
    stats: {
      posts: 10, // example static data
      comments: 42,
    },
  };



  res.status(200).json(data);
});
