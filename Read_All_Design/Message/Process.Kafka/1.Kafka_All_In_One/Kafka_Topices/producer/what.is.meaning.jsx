In Apache Kafka, a producer is:

An application or service that sends messages/events to Kafka topics.
Simple Definition
Producer = Message Sender

It produces data into Kafka.




Node.js API
     ↓
Kafka Producer
     ↓
Kafka Broker
     ↓
Topic Partitions




Producer Chooses Partition

Kafka producer internally does:

partition=hash(key)modnumber of partitions

Example:

hash(user1) % 3 = 1

Then:

Message goes to Partition-1





::-:: Broker Stores Message

Broker receives:

Partition-1:
  offset-0 → order-created

Stored on disk.




::_::Consumer Reads

Consumer subscribed to topic:

consumer.subscribe({
  topic: "orders"
})

Kafka assigns partition.

Example:

Consumer-A → Partition-1

Consumer reads message from partition.



::_:: Very Important Understanding
Producer decides partition.

NOT consumer.

Consumer only reads assigned partitions.


                Producer
                    │
         hash(user1) % 3
                    │
                    ▼
             Partition-1
                    │
            Kafka Broker
                    │
                    ▼
               Consumer
               