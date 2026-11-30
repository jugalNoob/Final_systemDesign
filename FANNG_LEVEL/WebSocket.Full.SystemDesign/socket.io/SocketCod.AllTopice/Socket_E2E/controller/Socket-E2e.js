import Student from '../models/student.model.js'
import crypto from 'node:crypto'

import CryptoJS from 'crypto-js';

import CryptoJS from 'crypto-js'

const DEFAULT_SECRET = 'secret key 123'

export const encrypt = (message, secret = DEFAULT_SECRET) => {
  if (message === undefined || message === null) return ''

  const text = typeof message === 'string' ? message : JSON.stringify(message)

  return CryptoJS.AES.encrypt(text, secret).toString()
}

export const decrypt = (cipherText, secret = DEFAULT_SECRET) => {
  if (!cipherText) return ''

  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, secret)
    const text = bytes.toString(CryptoJS.enc.Utf8)
    // If decryption fails, text will be empty
    return text ? JSON.parse(text) : ''
  } catch {
    return ''
  }
}



function Testsocket(io, socket) {
  socket.on('message', (ciphertext) => {
    // send to everyone except sender
    socket.broadcast.emit('message', ciphertext)
  })
}

export default Testsocket
