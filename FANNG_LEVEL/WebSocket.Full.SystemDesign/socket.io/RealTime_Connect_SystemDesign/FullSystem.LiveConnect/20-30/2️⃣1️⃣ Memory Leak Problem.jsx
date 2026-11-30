2️⃣1️⃣ Memory Leak Problem

WebSocket connections not cleaned.

Result:

RAM increases forever
Solution

Always cleanup:

socket.on("disconnect", () => {
   // remove listeners
});