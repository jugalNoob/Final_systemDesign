🔥 Important Upgrade (VERY IMPORTANT)
❗ Don’t send to all users at once

Bad:

for (const user of users)


Good (batching):

const BATCH_SIZE = 1000;

for (let i = 0; i < users.length; i += BATCH_SIZE) {
  const batch = users.slice(i, i + BATCH_SIZE);

  await Promise.all(
    batch.map(user =>
      emailQueue.add("sendGreeting", {
        userId: user._id.toString(),
        message
      })
    )
  );
}
