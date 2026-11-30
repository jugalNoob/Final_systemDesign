{
  "$id": "user-signup",
  "type": "object",
  "properties": {
    "email": { "type": "string" },
    "name": { "type": "string" },
    "signupDate": { "type": "string", "format": "date-time" }
  },
  "required": ["email", "name"]
}
