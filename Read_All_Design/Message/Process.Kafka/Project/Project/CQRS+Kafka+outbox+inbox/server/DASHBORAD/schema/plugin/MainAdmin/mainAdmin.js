
  import jwt from 'jsonwebtoken';

const secretKey = 'jhdscukhfvehihuifvdhifvdhiuyifvdiuhvfdygugvfdyufvdg';


export function AdminTokens(schema) {
  schema.methods.generateAdminToken = async function () {
    try {
      // Only admins can generate token
      // if (!this.Admin) throw new Error("User is not admin");

      // Only allow a specific email (example: karan@gmail.com)
      const allowedEmail = "xxxax@gmail.com";
      if (this.email !== allowedEmail) {
        throw new Error("User email is not allowed to generate admin token");
      }

      // Payload
      const payload = {
        userID: this._id.toString(),
        admin: this.Admin,
        email: this.email,
      };

      // Sign token
      const token = jwt.sign(payload, secretKey, { expiresIn: "10d" });

      // Save token in DB (optional)
      this.adminMains = [{ token:  token}]; // store latest admin token
      await this.save();

      return token;
    } catch (error) {
      console.error("Error generating admin token:", error.message);
      throw error;
    }
  };
};