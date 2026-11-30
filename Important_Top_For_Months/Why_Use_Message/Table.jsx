| Benefit                      | Simple meaning                                             |
| ---------------------------- | ---------------------------------------------------------- |
| **1. Background processing** | User doesn't wait for slow work                            |
| **2. High throughput**       | Process lots of messages/jobs                              |
| **3. Traffic buffering**     | Queue holds work during traffic spikes                     |
| **4. Retry**                 | Failed jobs can be tried again                             |
| **5. Reliability**           | Work can remain in the queue until processed               |
| **6. Scaling**               | Add more workers when workload increases                   |
| **7. Decoupling**            | API and worker don't need to directly depend on each other |
| **8. Load balancing**        | Multiple workers can share the work                        |
| **9. Delayed jobs**          | Do something later                                         |
| **10. Event-driven system**  | One event can trigger multiple services                    |
