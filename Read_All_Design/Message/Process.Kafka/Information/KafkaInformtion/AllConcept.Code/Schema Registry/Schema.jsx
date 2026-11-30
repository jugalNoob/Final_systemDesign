const { Kafka } = require('kafkajs');
const { SchemaRegistry } = require('@kafkajs/confluent-schema-registry');

const kafka = new Kafka({ clientId: 'app', brokers: ['localhost:9092'] });
const producer = kafka.producer();

const registry = new SchemaRegistry({ host: 'http://localhost:8081' }); // Schema Registry URL

async function sendUserSignup(user) {
  const schema = {
    type: 'json',
    schema: JSON.stringify({
      type: 'object',
      properties: {
        email: { type: 'string' },
        name: { type: 'string' }
      },
      required: ['email', 'name']
    })
  };

  const { id } = await registry.register(schema);
  const encoded = await registry.encode(id, user);

  await producer.send({
    topic: 'signUp_user',
    messages: [{ value: encoded }]
  });
}
