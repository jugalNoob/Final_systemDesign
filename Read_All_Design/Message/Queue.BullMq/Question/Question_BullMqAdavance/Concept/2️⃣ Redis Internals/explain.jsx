2️⃣ Redis Internals
Redis.Internal
 ├── List
 ├── Hash
 ├── SortedSet
 ├── PubSub
 └── Lua Script

Important for deep backend interviews.




Yes. BullMQ is built on top of Redis data structures. These Redis internals are not random topics—they are used inside BullMQ itself.

Think of it like:

BullMQ
   ↓
Redis Data Structures
   ↓
List
Hash
Sorted Set
Pub/Sub
Lua Scripts


1. List → Queue Storage

When you add a job:

await queue.add('send-email', {
  email: 'abc@gmail.com'
})

BullMQ internally pushes the job

 ID into Redis Lists.
 

Conceptually:

email:wait

Job1
Job2
Job3

Worker pulls:

email:wait
      ↓
email:active

Interview answer:

Redis List stores waiting jobs.



2. Hash → Job Data Storage

Job details are stored in Hashes.

Example:

{
   id:1,
   email:'abc@gmail.com',
   status:'waiting'
}

Redis:

bull:email:1

id      => 1
email   => abc@gmail.com
status  => waiting

Interview answer:

Redis Hash stores job metadata.


3. Sorted Set → Delayed Jobs / Priority Jobs

Suppose:

await queue.add(
  'email',
  data,
  {
    delay:60000
  }
)

Run after 1 minute.

BullMQ stores it in a Sorted Set.

Score = Future Timestamp

Job1 => 1750000000
Job2 => 1750001000
Job3 => 1750002000

Redis automatically keeps jobs ordered.

Also used for:

Priority Jobs
Delayed Jobs
Scheduled Jobs

Interview answer:

Redis Sorted Set manages delay and priority.


4. Pub/Sub → Notifications

Worker completes a job.

BullMQ can publish an event:

Job Completed

Redis Pub/Sub:

Worker
  ↓
Publish Event
  ↓
Subscriber Receives Event

Example events:

completed
failed
stalled
progress

Interview answer:

Redis Pub/Sub is used for job events and notifications.


5. Lua Scripts → Atomic Operations

This is the most important BullMQ interview topic.

Imagine:

Move Job
waiting
   ↓
active

If Redis crashes between operations:

Remove from waiting
❌ Crash
Not added to active

Job is lost.

BullMQ uses Lua Scripts:

Redis executes all steps together
Remove from waiting
Add to active
Update metadata

All-or-nothing.

Interview answer:

BullMQ uses Lua Scripts for atomic queue operations.
Complete BullMQ Internal Flow
queue.add()
      ↓
Hash (job data)

      ↓
List (waiting queue)

Worker
      ↓
Lua Script
      ↓
Move waiting → active

      ↓
Pub/Sub Event

completed

      ↓
Sorted Set
(for delay/retry/priority)
Senior Interview Question

Q: Which Redis data structures does BullMQ use internally?

Answer:

List      → Waiting jobs
Hash      → Job metadata
SortedSet → Delayed, retry and priority jobs
Pub/Sub   → Queue events
Lua Script→ Atomic operations

This is usually enough detail for Node.js,
 Redis, and BullMQ backend interviews.