Multiple Node.js workers can ALL produce simultaneously.

Kafka distributes messages into partitions.

Consumer Side

Parallelism limited by:

number of partitions

Formula:

Max Parallel Consumers=Number of Partitions

That is one of the most important Kafka scaling concepts.One More Important Thing

Producer scaling and consumer scaling are different.

Producer Side

