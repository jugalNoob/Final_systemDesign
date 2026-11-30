Alright—let’s make this practical and interview-ready. I’ll show you what a real Kafka lag dashboard looks like and how to build it using industry tools.

🧠 What you are monitoring

In Apache Kafka:

👉 Consumer Lag = Latest Offset − Consumer Offset

Latest Offset → how many messages produced
Consumer Offset → how many consumed
📊 Real Dashboard (what companies use)

Built using:

Prometheus (metrics collection)
Grafana (dashboard UI)
📈 Key Metrics (VERY IMPORTANT)
1. Consumer Lag (main metric)
kafka_consumergroup_lag


👉 Shows:

How far behind consumer is
2. Messages per second (throughput)
kafka_topic_partition_current_offset


👉 Shows:

Producer speed
3. Consumer rate
kafka_consumergroup_current_offset


👉 Shows:

Consumer processing speed
4. Lag per partition

👉 Important for scaling decisions

📊 Example Dashboard Layout
+--------------------------------------+
| Total Consumer Lag (Big Number)      |
|        25,000 messages ⚠️            |
+--------------------------------------+

+------------------+-------------------+
| Producer Rate    | Consumer Rate     |
| 10,000 msg/sec   | 6,000 msg/sec     |
+------------------+-------------------+

+--------------------------------------+
| Lag per Partition (Graph)            |
| P1: 5000 | P2: 8000 | P3: 12000      |
+--------------------------------------+

+--------------------------------------+
| Lag Trend Over Time (Line Chart)     |
| ↑ increasing = problem              |
+--------------------------------------+

🔥 What “healthy vs unhealthy” looks like
✅ Healthy system
Lag ~ 0 or stable
Consumer rate ≈ Producer rate
❌ Problem system
Lag increasing continuously 📈
Consumer slower than producer
⚙️ How to set it up (step-by-step)
1. Add Kafka Exporter

Use:
👉 Kafka Exporter

Run:

docker run -d \
  -p 9308:9308 \
  danielqsj/kafka-exporter \
  --kafka.server=localhost:9092

2. Connect Prometheus

Add config:

scrape_configs:
  - job_name: 'kafka'
    static_configs:
      - targets: ['localhost:9308']

3. Connect Grafana
Add Prometheus as data source
Import Kafka dashboard template

👉 Popular dashboard ID: 721 (Kafka Exporter Dashboard)

📊 Sample Query (Grafana)
Consumer Lag
kafka_consumergroup_lag{consumergroup="my-group"}

Total Lag
sum(kafka_consumergroup_lag)

🚨 Alerts (VERY IMPORTANT)

Set alerts like:

👉 If lag > 10,000 for 5 minutes
👉 If lag keeps increasing

Example:

sum(kafka_consumergroup_lag) > 10000

🧠 Real-world debugging using dashboard
Case 1: Lag increasing

👉 Problem: Consumer slow
👉 Fix: Scale consumers

Case 2: One partition high lag

👉 Problem: Uneven load
👉 Fix: Repartition / key strategy

Case 3: Sudden spike

👉 Problem: Traffic burst
👉 Fix: Autoscaling

🚀 Pro-level tips
Always monitor lag per partition, not just total
Combine with CPU + DB metrics
Use alerts, not just dashboards
🎯 Interview answer

👉
“We monitor Kafka lag using Prometheus and Grafana by tracking consumer lag metrics, throughput, and partition-level delays. Alerts are set to detect when lag increases, indicating that consumers are not keeping up with producers.”