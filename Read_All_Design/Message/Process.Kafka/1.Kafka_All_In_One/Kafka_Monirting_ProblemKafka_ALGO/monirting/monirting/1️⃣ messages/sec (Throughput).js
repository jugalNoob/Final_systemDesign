1️⃣ messages/sec (Throughput)

Measures:

How many Kafka messages processed per second
Why Important?

Detect:

traffic spikes
slow consumers
overload
scaling requirements
Example
100 messages/sec → normal
50000/sec → traffic spike
5/sec → consumer issue
Implementation

Create Counter:

export const kafkaMessagesProcessed =

    new client.Counter({

        name: 'kafka_messages_processed_total',
        help: 'Total Kafka messages processed',
        labelNames: ['topic']


    });

    
Increment During Consumption


kafkaMessagesProcessed


   .labels(topic)
   .inc();


Prometheus Calculates Rate

PromQL:

rate(kafka_messages_processed_total[1m])

Meaning:

messages per second