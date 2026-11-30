
  import jwt from 'jsonwebtoken';

const secretKey = 'jhdscukhfvehihuifvdhifvdhiuyifvdiuhvfdygugvfdyufvdg';

export function referhjwtPlugin(schema) {
  schema.methods.generateRefreshToken= async function () {
    const token = jwt.sign({ userID: this._id.toString(), email: this.email },
      secretKey,
      { expiresIn: '1hr' }
    );

    this.refreshTokens = [{ token }];
    await this.save();

    return token;
  };
}
