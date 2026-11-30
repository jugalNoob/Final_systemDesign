🔥 Correct In-Memory Leaky Bucket (Queue-Based)

Here’s the proper version 👇

class LeakyBucket {
  constructor(capacity, leakRate) {
    this.capacity = capacity;     // max queue size
    this.leakRate = leakRate;     // requests per second
    this.queue = [];

    // start leaking process
    setInterval(() => {
      this.leak();
    }, 1000 / this.leakRate);
  }

  tryRequest(req) {
    if (this.queue.length >= this.capacity) {
      return false; // ❌ reject
    }

    this.queue.push(req); // ✅ enqueue
    return true;
  }

  leak() {
    if (this.queue.length > 0) {
      const req = this.queue.shift(); // FIFO
      this.process(req);
    }
  }

  process(req) {
    console.log("Processing:", req);
  }
}

🧪 Usage Example
const bucket = new LeakyBucket(5, 2); // 5 capacity, 2 req/sec

setInterval(() => {
  const allowed = bucket.tryRequest({ time: Date.now() });

  console.log(allowed ? "Accepted" : "Rejected");
}, 100);

🔄 Behavior Now (Correct)
Incoming requests → queued
Queue full → rejected
Worker → processes 2/sec
