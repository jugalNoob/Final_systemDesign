import {  createUserService  } from './post.transcation/post.Transcation.js'

export const createUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const result = await createUserService({
      name,
      email,
      password
    });

    const token =await result.generateAccessToken();

    console.log("Generated Token:", token);

    return res.status(201).json({
      success: true,
      data: result,
      token
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};