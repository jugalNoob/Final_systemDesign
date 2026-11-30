Resume After Crash

Suppose consumer crashes.

Before crash:

Processed until offset 1200

Server restarts.

Kafka remembers:

Last committed offset = 1200

Consumer resumes from:

offset 1201

So:

✅ No need to start from beginning
✅ System continues safely