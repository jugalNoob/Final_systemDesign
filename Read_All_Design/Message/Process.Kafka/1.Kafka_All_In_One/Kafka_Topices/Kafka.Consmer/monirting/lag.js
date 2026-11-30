// Kafka Lag ------------------------------->>>

export const kafkaLag = new client.Gauge({
    name: 'kafka_consumer_lag',
    help: 'Kafka consumer lag',
    labelNames: ['topic', 'group']
});



setInterval(() => {

    const lag = latestOffset - consumerOffset;

    kafkaLag
        .labels(
            'signUp_user',
            'signup-email-group'
        )
        .set(lag);

}, 5000);