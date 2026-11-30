🟢 STEP 1 — SINGLE NODE DATABASE
🎯 Goal:

Basic storage system

🧠 Idea:

Simple key-value store

⚙️ Build:
// simple-db.js
const db = new Map();

function write(key, value) {
  db.set(key, value);
}

function read(key) {
  return db.get(key);
}

💡 Why:

Everything starts with data storage