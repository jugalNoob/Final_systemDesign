import {connectMongo} from "../../../../../config/Mongodb.connect/db.js";

import {initProducer} from '../../../../../Kafak.post/Producer/Produer.Init/Prodcuer.js';



import {
  processOutbox
} from "./outbox.worker.js";





const startWorker = async () => {

  try {

    await connectMongo();

    await initProducer();

    console.log(
      "✅ Worker Started"
    );

    processOutbox();

    setInterval(
      processOutbox,
      5000
    );

  } catch (error) {

    console.error(
      "❌ Worker Startup Failed:",
      error.message
    );

    process.exit(1);

  }

};

startWorker();