import { FlowProducer } from 'bullmq';
import { connection } from '../../config/redis/connect.js';

const flow = new FlowProducer({ connection });

const postuser = async (req, res) => {

  const { email, phone } = req.body;

  try {

    await flow.add({
      name: 'user-register',
      queueName: 'main-queue',

      children: [

        {
          name: 'send-email',
          queueName: 'send-email',
          data: { email }
        },

        {
          name: 'send-phone',
          queueName: 'send-phone',
          data: { phone }
        }

      ]
    });

    return res.status(201).json({
      success: true,
      message: 'Jobs added successfully'
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      error: error.message
    });

  }
};