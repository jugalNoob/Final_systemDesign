

let batch = [];
const BATCH_SIZE = 5;
const FLUSH_INTERVAL = 5000; // 5 sec

export function addToBatch(item) {
  batch.push(item);

  if (batch.length >= BATCH_SIZE) {
    flushBatch();
  }
}

// 🔥 Auto flush (important)
setInterval(() => {
  if (batch.length > 0) {
    flushBatch();
  }
}, FLUSH_INTERVAL);

async function flushBatch() {
  const currentBatch = [...batch];
  batch = [];

  console.log("🔥 Sending batch:", currentBatch.length);

  await sendBatchToKafka(currentBatch);
}





Batching algorithm is one of the most important backend performance techniques. Let’s understand it in a very simple way.

🧠 What is batching?
👉 Batching = collect many small tasks → process together
Instead of:
request → DB write (1 by 1) ❌ slow

We do:
request → queue → batch → DB write (100 at once) ✅ fast


🚀 Why we use batching?
1️⃣ Performance boost ⚡


1 DB call = slow


100 DB calls = very slow


1 batch of 100 = very fast


👉 reduces network + DB overhead

2️⃣ Reduce cost 💰
Fewer:


DB connections


network calls


CPU usage



3️⃣ Handle high traffic 📈
Example:


100,000 requests/sec


Without batching ❌ DB will crash
With batching ✅ system survives

4️⃣ Smooth traffic spikes 🌊
Instead of overload → we buffer and process slowly

🧠 Real backend example
Kafka + Batch + DB
User request
   ↓
Kafka topic
   ↓
Consumer collects messages
   ↓
Batch (100 records)
   ↓
Insert into DB


🔥 Simple batching algorithm (Node.js)


let batch = [];
const BATCH_SIZE = 5;

function addToBatch(item) {


    batch.push(item);

    if (batch.length === BATCH_SIZE) {

        
        flushBatch();
    }
}

function flushBatch() {
    console.log("🔥 Writing batch to DB:", batch);

    // DB insert here (bulk insert)
    batch = [];
}