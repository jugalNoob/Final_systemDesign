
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
