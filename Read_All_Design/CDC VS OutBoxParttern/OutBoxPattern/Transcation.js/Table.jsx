| Normal `create()`              | Transaction                          |
| ------------------------------ | ------------------------------------ |
| One independent operation      | Multiple related operations          |
| Simple                         | More complex                         |
| Less overhead                  | More overhead                        |
| Usually faster                 | Usually slower                       |
| Failure affects that operation | Failure can rollback all operations  |
| Good for signup/user creation  | Good for order + payment + inventory |
