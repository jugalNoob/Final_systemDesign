//My Folder Structure  Important ----------------------->>>



Outbox.Pattern
│
├── Consumer
│   ├── Consumer.Sign.js
│   ├── inbox.Cosumer.js
│
├── Controller
│   └── Post.outBox.js
│
├── DQL
│   └── dlqProducer.js
│
├── model
│   ├── indexbox.Kafka.js
│   ├── outbox.model.js
│   ├── user.model.js
│
├── OutBox.Process
│   ├── 2.OutBox.kafak.js
│   ├── OutBox.Kafka.Process.js
│
└── Producer
    ├── inbox.Producer.sign.js
    └── outBox.Producer.Sign.js



/// ------------------------------->>> ::::::::::: ----------- >> 

src/
│
├── api/
│   └── user.controller.js
│
├── models/
│   ├── user.model.js
│   ├── outbox.model.js
│   └── inbox.model.js
│
├── kafka/
│   ├── producer.js
│   ├── consumer.js
│   ├── dlq.producer.js
│   └── topics.js
│
├── outbox/
│   └── outbox.processor.js
│
├── services/
│   └── email.service.js
│
└── app.js
