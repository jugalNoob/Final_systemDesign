2️⃣ Monitoring main queue stats
import {emailQueue} from "../queue/queuebullmq.js";

const now = () => new Date().toISOString();

const logQueueStats = async () => {
  const counts = await emailQueue.getJobCounts();

  console.log(
    `[${now()}] 📊 Waiting:${counts.waiting} Active:${counts.active} Completed:${counts.completed} Failed:${counts.failed}`
  );
};

setInterval(logQueueStats, 5000);

What it does:

getJobCounts() gives counts of jobs in different states:

waiting → jobs waiting to be processed

active → jobs currently being processed

completed → successfully processed jobs

failed → jobs that failed

setInterval logs these stats every 5 seconds, so you can
 monitor your queue health in real time.

✅ Interview Tip:

“Monitoring job counts helps ensure the 
queue is healthy and there’s no backlog.”