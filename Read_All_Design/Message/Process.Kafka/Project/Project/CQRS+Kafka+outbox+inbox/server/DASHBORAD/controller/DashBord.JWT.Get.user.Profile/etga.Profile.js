import { asyncHandler } from '../../util/Try_catch.js'
import crypto from 'crypto';



const users = {}; // demo in-memory store


export const DashBorad = asyncHandler(async (req, res) => {

  const data = { user: req.user };


   let etag=  crypto.createHash('md5').update(JSON.stringify(data)).digest('hex');


      if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }


    res.setHeader('ETag', etag);
  res.setHeader('Cache-Control', 'private, max-age=60,stale-while-revalidate=300');


  res.status(200).json({
    success: true,
    message: "Welcome to Dashboard",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
    },
  });
});
