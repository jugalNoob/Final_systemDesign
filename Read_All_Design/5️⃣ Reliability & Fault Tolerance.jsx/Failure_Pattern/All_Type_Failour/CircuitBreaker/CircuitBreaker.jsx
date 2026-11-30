
import CircuitBreaker from 'opossum';
import { User } from '../../model/Student.js';

async function fetchStudents() {
  return await User.find({});
}

const options = {
  timeout: 3000,               // if DB takes longer → fail
  errorThresholdPercentage: 50, // 50% failures → open circuit
  resetTimeout: 10000           // after 10s → half-open to test
};

const studentBreaker = new CircuitBreaker(fetchStudents, options);

// Fallback
studentBreaker.fallback(() => {
  return []; // return empty array or cached data
});

export default studentBreaker;


Integration:

import studentBreaker from './CricuitBreaker.jsx';

app.get('/students', async (req, res) => {
  try {
    const data = await studentBreaker.fire();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Service temporarily unavailable' });
  }
});


✅ Use this whenever DB or external APIs are slow or unreliable.

2️⃣ Failover

Goal: Automatically switch to a backup service if the primary fails.

How to use:

Suppose you have a primary Redis + backup Redis or primary DB + read replica:

async function fetchWithFailover() {
  try {
    return await primaryDB.find();
  } catch (err) {
    console.log("Primary failed, switching to backup");
    return await backupDB.find();
  }
}


Or for APIs:

const response = await fetch(primaryAPI).catch(() => fetch(backupAPI));


✅ Use this for critical endpoints where downtime is unacceptable.

3️⃣ Graceful Degradation

Goal: Serve partial functionality when full service is unavailable.

Example in your Node.js API:

app.get('/students', async (req, res) => {
  try {
    const data = await User.find({});
    res.json(data);
  } catch (err) {
    res.json({ message: "Partial data available", students: [] });
  }
});


Combine with cached/stale data to ensure core functionality still works.

✅ Great for front-end apps where showing partial content is better than nothing.
