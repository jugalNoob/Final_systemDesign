🧠 Core Problems
Problem 1 — WRITE EXPLOSION

Millions of users clicking:

LIKE POST

Example:

100K writes/sec

Challenges:

DB overload
lock contention
hot documents
duplicate likes
counter consistency


🧠 MAIN PROBLEM

Suppose celebrity posts:

10M users like post

Now system must solve:

| Problem         | Example                |
| --------------- | ---------------------- |
| Massive writes  | likes/sec              |
| Massive reads   | homepage opens         |
| Duplicate likes | spam clicking          |
| Hot partitions  | celebrity post         |
| DB overload     | millions updates       |
| Feed reads      | billions requests      |
| Analytics       | trends/recommendations |
