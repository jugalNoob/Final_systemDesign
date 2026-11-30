3️⃣ Redis Connection (shared)
// redisConnection.js
const IORedis = require('ioredis');
const connection = new IORedis();
module.exports = connection;