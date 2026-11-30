⏱️ STEP 6 — TIMESTAMP ORDERING (TrueTime-lite)
🎯 Goal:

Correct ordering across regions

🧠 Idea (Inspired by TrueTime):

Instead of exact time:

timestamp = [earliest, latest]

⚙️ Simplified Implementation:
function getTimestamp() {
  const now = Date.now();
  return {
    earliest: now - 5,
    latest: now + 5
  };
}

💡 Why:

Clocks are not perfectly synced globally