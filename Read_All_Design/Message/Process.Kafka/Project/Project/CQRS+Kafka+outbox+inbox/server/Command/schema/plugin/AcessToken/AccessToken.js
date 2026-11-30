
  import jwt from 'jsonwebtoken';


  
const secretKey='jhdscukhfvehihuifvdhifvdhiuyifvdiuhvfdygugvfdyufvdg'


export function jwtPlugin(schema) {
  schema.methods.generateAccessToken = async function () {
    const token =jwt.sign(
  {
    userId: this._id.toString(), // ✅ standard key
    email: this.email
  },
  secretKey,
  { expiresIn: '2m' }

    );





    this.tokens = [{ token }];
    await this.save();

    return token;
  };
}


