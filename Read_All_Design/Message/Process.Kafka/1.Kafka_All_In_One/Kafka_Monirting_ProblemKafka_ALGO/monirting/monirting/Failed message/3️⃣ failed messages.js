3️⃣ failed messages

Measures:

How many messages failed processing
Why Important?

Detect:

DB errors
invalid payloads
downstream failures
poison messages
Metric
export const failedMessages =



    new client.Counter({
        name: 'kafka_failed_messages_total',
        help: 'Failed Kafka messages'
    });
Usage
catch(error){

   failedMessages.inc();

}