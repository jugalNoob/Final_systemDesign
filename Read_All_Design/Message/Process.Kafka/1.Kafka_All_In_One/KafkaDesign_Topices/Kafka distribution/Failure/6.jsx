📉 STEP 6 — Lag Monitoring Simulation

We calculate lag:

Lag = LatestOffset - ConsumerOffset


Pseudo:

function calculateLag(latest, committed) {
  return latest - committed;
}

📊 What You Will Observe
1. Normal state
smooth processing
2. Slow consumer
Lag increasing: 100 → 500 → 5000

3. Retry storm
CPU spikes
log flood
DB overload

4. Broker crash
temporary message failure
leader election logs

5. Recovery
system stabilizes
lag slowly decreases