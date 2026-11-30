Why not store everything in the List?

Imagine:

{
  name: 'Jugal',
  email: 'jugal@gmail.com',
  address: '....',
  profile: '....',
  ...
}

If Redis moved huge objects around in queue operations:

waiting → active → completed

it would be slower.

Instead:

List  -> only Job IDs
Hash  -> actual data

This is faster and uses Redis efficiently.

Easy Interview Answer
Redis List:
Stores job IDs in execution order.

Redis Hash:
Stores complete job information and metadata.

Example:

List:
[1, 2, 3, 4]

Hash:
Job-1 -> {name:'Jugal', email:'jugal@gmail.com'}
Job-2 -> {name:'Karan', email:'karan@gmail.com'}

So yes, List stores the queue of job IDs, and Hash stores the actual job data (name, email, payload, status, etc.).





BullMQ might conceptually store:

1. Hash = Actual Job Data
bull:email:1

name  => Jugal
email => jugal@gmail.com
jobId => 1
status => waiting

Think:

Hash = Complete Job Object

Like MongoDB document:

{
  jobId: 1,
  name: 'Jugal',
  email: 'jugal@gmail.com',
  status: 'waiting'
}
2. List = Queue Order

BullMQ doesn't put the whole object in the queue list.

Instead it stores references (job IDs).

bull:email:wait

1
2
3
4
5

Think:

List = Job IDs waiting to execute

Like:

Queue:

Job-1
Job-2
Job-3

Worker takes Job-1:

bull:email:wait

2
3
4
5

Then Worker looks up:

bull:email:1

(Hash)

and gets:

{
  name: 'Jugal',
  email: 'jugal@gmail.com'
}