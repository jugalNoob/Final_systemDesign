| Scenario                                      | Result                                  |
| --------------------------------------------- | --------------------------------------- |
| Duplicate client request                      | ✅ Blocked by Redis Idempotency          |
| Two requests at the same time                 | ✅ Prevented by Redis Lock               |
| Producer crashes before sending               | ❌ Message lost                          |
| Kafka broker crashes after receive (`acks=0`) | ❌ Message may be lost                   |
| Consumer crashes before MongoDB write         | ❌ Message lost                          |
| MongoDB write fails                           | ❌ Message lost                          |
| Duplicate Kafka processing                    | Not handled (acceptable in this design) |



Why This Is At-Most-Once

An At-Most-Once system prioritizes speed and avoiding duplicates over guaranteed delivery.

Characteristics:

✅ Redis Idempotency prevents duplicate client requests.
✅ Redis Lock prevents concurrent updates.
✅ Kafka acks=0 minimizes producer latency.
❌ No retries if Kafka or MongoDB fails.
❌ No Outbox Pattern.
❌ No Inbox Pattern.
❌ Message loss is acceptable.

This makes the design well-suited for workloads like analytics, logs, metrics, click tracking, page views, and telemetry, where losing a small number of events is acceptable but processing duplicates would distort the data.