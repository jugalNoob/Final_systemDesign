Difference vs Simple Queue

| Feature   | Simple Job | Step Function Style |
| --------- | ---------- | ------------------- |
| Structure | Single job | Multi-step workflow |
| Retry     | Whole job  | Per step            |
| Scaling   | Limited    | Per step scaling    |
| Debugging | Hard       | Easy                |
