
const SECRET_KEY = crypto
  .createHash('sha256')
  .update('super-secret-key')
  .digest() // 32 bytes


  

const IV_LENGTH = 16

function encrypt(text) {
  const iv = crypto.randomBytes(IV_LENGTH)
  const cipher = crypto.createCipheriv('aes-256-cbc', SECRET_KEY, iv)

  let encrypted = cipher.update(text, 'utf8', 'hex')
  encrypted += cipher.final('hex')

  return {
    iv: iv.toString('hex'),
    data: encrypted
  }
}

function decrypt(encrypted) {
  const iv = Buffer.from(encrypted.iv, 'hex')
  const decipher = crypto.createDecipheriv('aes-256-cbc', SECRET_KEY, iv)

  let decrypted = decipher.update(encrypted.data, 'hex', 'utf8')
  decrypted += decipher.final('utf8')

  return decrypted
}
