Most Important Kafka Concept

Offsets allow:

replay
recovery
reliability
resume after crash
consumer tracking

That is one reason Kafka is powerful for distributed systems.




Consumer Tracking ::::::::::::::::::::::::::::::::::::::


Kafka tracks:

Which consumer read which offset

Example:

Consumer-A processed:
offset 0 → 500

Kafka stores:

Current Offset = 500

Next time consumer starts:

Start from 501

This is called:

Consumer Offset Tracking