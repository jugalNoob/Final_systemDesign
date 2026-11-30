// const argon2 = require("argon2");


import argon2 from "argon2";

export function hashPassword(schema) {
  schema.pre("save", async function () {
    if (this.isModified("password")) {
      this.password = await argon2.hash(this.password);
    }
  });
}
