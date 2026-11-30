// --->> my dashborad high scable  

// --->> Etag redis base  

// --->> http cache Private  

// --->> redis cache 


import jwt from "jsonwebtoken";
import { User } from "../../model/student_logine.js";
import {handleRefreshToken} from '../ReferhToken/referToken.js'
import redisClient from '../../Redis/redisClient.js'

const secretKey = process.env.secretKey
export const MiddleAccess = async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      return res.status(401).json({ message: "Access token missing" });
    }

    // 1️⃣ Verify token first
    const decoded = jwt.verify(token, secretKey);

    const redisKey = `USER:${decoded.id}`;

    // 2️⃣ Check Redis
    const cachedUser = await redisClient.get(redisKey);
    if (cachedUser) {
      req.user = JSON.parse(cachedUser);
      return next();
    }

    // 3️⃣ DB fallback
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;

    // 4️⃣ Store in Redis
    await redisClient.setEx(redisKey, 900, JSON.stringify(user));

    return next();

  } catch (err) {
    if (err.name === "TokenExpiredError") {
      const user = await handleRefreshToken(req, res);
      if (!user) {
        return res.status(401).json({ message: "Session expired" });
      }
      req.user = user;
      return next();
    }

    return res.status(401).json({ message: "Invalid token" });
  }
};
