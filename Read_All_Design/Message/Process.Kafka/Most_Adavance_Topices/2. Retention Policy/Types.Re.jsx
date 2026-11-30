Types of Retention
1. Time-Based Retention

Most common.

retention.ms=604800000
Keep Data for 7 Days
2. Size-Based Retention

Example:

retention.bytes=10737418240
10 GB

If topic exceeds 10 GB:

Delete Old Segments
3. Both Together

Example:

7 Days OR 10 GB

Whichever limit is reached first.