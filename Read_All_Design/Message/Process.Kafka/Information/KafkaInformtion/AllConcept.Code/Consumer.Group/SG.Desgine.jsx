Topic: signUp_user (3 partitions)
Partitions: 0,1,2

Single Consumer:
 ┌───────────────┐
 │ Consumer 1    │
 │ Reads 0,1,2   │
 └───────────────┘
 ┌───────────────┐
 │ Consumer 2    │
 │ Reads 0,1,2   │
 └───────────────┘   <- Duplicate reads!

Consumer Group: signup-group
 ┌───────────────┐      ┌───────────────┐
 │ Consumer 1    │      │ Consumer 2    │
 │ Reads 0,1     │      │ Reads 2       │
 └───────────────┘      └───────────────┘
 <- No duplicates, load shared

    
 So in code terms:

Single Consumer: just kafka.consumer({}) → reads everything alone.

Consumer Group: kafka.consumer({ groupId: "your-group" }) → partitions are shared, offsets tracked, scalable.