Step 1. Redis Idempotency (No Duplicate Request)

If a user clicks the button five times,

Signup
Signup
Signup
Signup
Signup

Redis stores

idem:abc123 = processing

Only the first request continues.

Others return

Already Processing

Result

✅ No duplicate API request.

Step 2. MongoDB Transaction

Inside one transaction

Start Transaction

Insert User

Insert Outbox Event

Commit

Example

Users

{
   _id:1,
   name:"Jugal"
}

Outbox

{
   eventId:"xyz",
   type:"USER_CREATED",
   processed:false
}

If the database crashes before commit

Nothing is saved.

If commit succeeds

Both documents exist.

Result

✅ No lost database data.

Step 3. Outbox Pattern

Worker continuously checks

processed:false

Example

while(true){

findOne({
processed:false
})

}

Worker sends the event to Kafka.

After Kafka confirms

processed:true

Result

✅ If Kafka is down, the event stays in Outbox and is retried later.

No data loss.

Step 4. Kafka Producer

Use

producer.send({

acks:-1,

idempotent:true

})

Meaning

Leader writes

↓

Follower1 writes

↓

Follower2 writes

↓

Success

If one follower hasn't stored the message, Kafka does not acknowledge success.

Result

✅ No message loss due to replica failure.

Step 5. Kafka Consumer

Consumer receives

USER_CREATED

Before processing, check the Inbox collection.

Inbox

eventId

If

eventId exists

↓

Skip

Else

Process

↓

Insert Inbox Record

Result

✅ Duplicate Kafka messages are ignored.

Step 6. SSE

After processing completes

SSE

event:user-created

data:{
success:true
}

Browser receives

Signup Successful

Real-time notification without polling.