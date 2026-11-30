import jwt from 'jsonwebtoken';
import { User } from '../../models/student.js';
 import {NewReferToken} from  '../NewReferToken/newrefertoken.js'

 const secretKey=process.env.secretKey

export const handleRefreshToken = async (req, res) => {
  try {

    // check Cookies In my Cookiess
    const refreshToken = req.cookies.refreshToken;
    console.log(req.cookies.refreshTokenn)
    // if (!refreshToken) return null; // no token

       if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refer Token is Missing token missing",
      });
    }


// And Then verfiy ---------------->>>
    const decodedRefresh = jwt.verify(refreshToken, secretKey);

    const user = await User.findById(decodedRefresh.userID);
    if (!user) return null;

    if (!user.refreshTokens.some(t => t.token === refreshToken)) return null;

  console.log('this add token come forem to referauth')


    //after  Generate new access token 
    const newAccessToken = await user.generateAccessToken();

    // Set cookie with new access token
    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      expires: new Date(Date.now() + 15 * 60 * 1000),
    });

    return user; // return user object for middleware

    
  } catch (err) {
 // 🔁 Access token expired → try refresh token
    if (err.name === "TokenExpiredError") {
      const user = await  NewReferToken(req, res);
console.log(user , 'access Token With referToken')
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Access token expired & refresh token invalid",
        });
      }



      req.user = user;
      return next();
    }

  }
};

