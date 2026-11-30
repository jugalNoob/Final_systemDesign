3️⃣ Cleaning completed jobs
const cleanCompleted = async () => {
  await emailQueue.clean(60000, 1000, "completed");
};

setInterval(cleanCompleted, 60000);

What it does:

Removes old completed jobs from Redis to save memory.

60000 → remove jobs older than 60 seconds

1000 → remove up to 1000 jobs at a time

Runs every 1 minute automatically.

✅ Interview Tip:

“Cleaning completed jobs prevents memory bloat and keeps Redis efficient.”

4️⃣ Monitoring Dead Letter Queue
const dlq = new Queue("send-welcome-email_DLQ", { connection });

const ALERT_THRESHOLD = 10;

async function monitorDLQ() {
  const counts = await dlq.getJobCounts();

  if (counts.waiting > ALERT_THRESHOLD) {
    console.log(`[${now()}] 🚨 ALERT: DLQ has ${counts.waiting} failed jobs!`);
  } else {
    console.log(`[${now()}] ✅ DLQ Healthy → ${counts.waiting} jobs`);
  }
}

setInterval(monitorDLQ, 30000);

What it does:

Checks how many jobs are in the DLQ every 30 seconds.

Alert Threshold → if waiting jobs exceed 10, it logs an alert.

Otherwise, logs that the DLQ is healthy.

✅ Interview Tip:

“Monitoring the DLQ ensures that failed jobs don’t accumulate unnoticed. Alerts help take timely action.”




| Feature                     | Importance (Interview Explanation)                                                    |
| --------------------------- | ------------------------------------------------------------------------------------- |
| **DLQ**                     | Captures jobs that failed after retries, keeping main queue clean.                    |
| **Queue stats**             | Helps monitor the number of waiting, active, completed, and failed jobs in real time. |
| **Cleaning completed jobs** | Frees up Redis memory and improves performance.                                       |
| **DLQ monitoring**          | Alerts the team when too many jobs fail, enabling quick debugging.                    |



6️⃣ Simple Analogy

Main queue → kitchen order board → jobs = orders

Worker → chefs processing orders

Completed jobs → finished dishes → removed from board to save space

DLQ → spoiled dishes → need attention

Monitoring → manager checking orders & spoiled dishes




💡 Interview Tip:
You can explain it in 3 sentences:

“We have a main email queue and a Dead Letter Queue (DLQ) for failed jobs. We monitor queue stats and clean completed jobs to keep Redis healthy. The DLQ is monitored, and alerts are triggered if too many jobs fail, ensuring reliability and observability.”


