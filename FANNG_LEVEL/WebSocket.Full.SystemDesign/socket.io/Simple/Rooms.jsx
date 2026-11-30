🧠 What is socket.rooms?

In Socket.IO:

socket.rooms


👉 It’s a Set (collection) of rooms the socket is in.

Example:

console.log(socket.rooms)


Output:

Set { 'socketId', 'room1' }

✅ Correct Usage
🔹 1. Join a room
socket.join('room1')

🔹 2. Check if socket is in a room
if (socket.rooms.has('room1')) {
  console.log('User is in room1')
}

🔹 3. Leave a room
socket.leave('room1')

🔥 Fix Your Code
❌ Your Version
socket.rooms.(type)

✅ Correct Version
io.on('connection', (socket) => {

  console.log(socket.id)

  socket.on('message', (msg) => {

    const room = msg.type  // assuming msg has type

    socket.join(room)

    console.log('Rooms:', socket.rooms)

    // send message to room
    io.to(room).emit('message', msg)

  })

})

⚡ Example Input

Client sends:

socket.emit('message', {
  type: 'chat-room-1',
  text: 'hello'
})

⚡ What Happens
User joins room chat-room-1
Message broadcast to that room
🧠 Key Concepts (Interview 🔥)
✔️ socket.rooms is:
a Set
contains:
socket.id (default room)
joined rooms
✔️ Broadcasting
io.to(room).emit()        // everyone in room
socket.to(room).emit()    // everyone except sender

⚠️ Common Mistakes

❌ Treating rooms like function
❌ Not joining room before emitting
❌ Forgetting room-based scaling

🚀 Advanced (Your Level)
🔹 Send to multiple rooms
io.to(['room1', 'room2']).emit('message', msg)

🔹 Scale with Redis
// required for multi-server
io.adapter(createAdapter(pubClient, subClient))

🧠 Interview Perfect Answer

👉 “In Socket.IO, socket.rooms is a Set that tracks all rooms a client is part of. We use join() and leave() to manage rooms and io.to(room).emit() to broadcast messages.”