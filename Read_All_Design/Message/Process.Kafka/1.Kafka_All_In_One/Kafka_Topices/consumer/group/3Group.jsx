If You Run THREE Consumers SAME GROUP

Example:

groupId = order-group

and run:

consumer1.js

consumer2.js

consumer3.js

Kafka distributes:

| Consumer | Partition |
| -------- | --------- |
| C1       | P0        |
| C2       | P1        |
| C3       | P2        |




If You Have MORE Consumers Than Partitions

Example:

Partitions = 3
Consumers = 5

Result:

| Consumer | Status |
| -------- | ------ |
| C1       | Active |
| C2       | Active |
| C3       | Active |
| C4       | Idle   |
| C5       | Idle   |



5 partition  and 3 consumer 


1 consumer use 2 partotion 0 , 1

2 consumer user 2 partition 2 , 4

3 consumer users 1 partition 5
