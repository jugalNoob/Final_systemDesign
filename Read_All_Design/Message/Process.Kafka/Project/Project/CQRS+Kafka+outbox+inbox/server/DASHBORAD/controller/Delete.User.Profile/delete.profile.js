
import { User } from '../../models/student.js';
import jwt from 'jsonwebtoken';


// delete my email password in db base  

// delete my cookies   statless  

// delete my redis key 


export const logoutFromAllDevices = async (req, res) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: "No user logged in" 
      });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.ACCESS_SECRET);

    const user = await User.findById(decoded.userID);

    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    // ✅ Remove ALL refresh tokens (all devices logout)
    user.refreshTokens = [];
    await user.save();
  


// Delete for access Topken Important 
      await redisClient.del(`ACCESS_TOKEN:${token}`);


       // 2️⃣ Remove Redis user session cache
    await redisClient.del(`USER_SESSION:${decoded.userID}`);


    // ✅ Clear cookies
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    // // 3️⃣ Optional: Blacklist current access token
    // await redisClient.setEx(
    //   `BLACKLIST:${token}`,
    //   60 * 15,
    //   "true"
    // );

//     const isBlacklisted = await redisClient.get(`BLACKLIST:${token}`);
// if (isBlacklisted) {
//   return res.status(401).json({ message: "Token invalidated" });
// }



    return res.status(200).json({
      success: true,
      message: "Logged out from all devices successfully"
    });
  



  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// delete my email password in db base  

// delete my cookies   statless  

// delete my redis key 