const kafka = require('../client/client');

const producer = kafka.producer();

async function initProducer() {
  await producer.connect();
  console.log('✅ Kafka Producer connected');
}

async function sendMessage(topic, messageObj) {
  await producer.send({
    topic,
    messages: [
      {
        key: messageObj.email || 'null',
        value: JSON.stringify(messageObj),
      },
    ],
  });
  console.log(`📩 Message sent to ${topic}:`, messageObj);
}

async function disconnectProducer() {
  await producer.disconnect();
  console.log('✅ Producer disconnected');
}

module.exports = { initProducer, sendMessage, disconnectProducer };
