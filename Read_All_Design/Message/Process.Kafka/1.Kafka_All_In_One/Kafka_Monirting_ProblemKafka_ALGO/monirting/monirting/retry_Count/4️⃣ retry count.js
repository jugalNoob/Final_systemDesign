4️⃣ retry count

Measures:

How many retries happened
What Is Retry?

Message processing fails:

MongoDB timeout
Redis unavailable
Email service down

Consumer retries message.

Poison Message

A permanently failing message.

Example:

{
  "email": null
}

Every retry fails forever.

This creates:

Retry Storm

Very dangerous.

Retry Metric
export const kafkaRetries =
    new client.Counter({
        name: 'kafka_retry_total',
        help: 'Kafka retries'
    });
Usage
catch(error){

   kafkaRetries.inc();

}