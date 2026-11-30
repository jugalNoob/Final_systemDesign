Imagine This Situation

Your Node.js application calls another API.

Node.js
   │
   ▼
Payment API

But the Payment API is temporarily down.

Request ❌ Failed

Should your application retry immediately?

Retry
Retry
Retry
Retry
Retry

❌ No.

If 1,000 users all retry instantly,
 the server receives another 1,000 requests and may crash.

Instead, we wait before retrying.

This waiting time is called Backoff.

What is Exponential Backoff?

Every retry waits longer than the previous retry.

Example:

Retry 1 → Wait 100ms
Retry 2 → Wait 200ms
Retry 3 → Wait 400ms
Retry 4 → Wait 800ms
Retry 5 → Wait 1600ms

Notice:

100
200
400
800
1600

Each retry doubles the previous delay.

That's why it's called Exponential Backoff.

Your Function
function exponentialBackoff(base = 100, attempt = 0, max = 5000) {

Parameters:

base = 100

Initial delay.

attempt = 0

Which retry number.

max = 5000

Never wait more than 5 seconds.

Step 1
const backoff = Math.min(
    base * Math.pow(2, attempt),
    max
);

This calculates the delay.

First Retry
base = 100

attempt = 0
100 × 2⁰

100 × 1

100 ms
Second Retry
attempt = 1
100 × 2¹

100 × 2

200 ms
Third Retry
attempt = 2
100 × 2²

100 × 4

400 ms
Fourth Retry
attempt = 3
100 × 8

800 ms
Fifth Retry
attempt = 4
100 × 16

1600 ms

Table

Attempt	Formula	Delay

0	100 × 2⁰	100ms

1	100 × 2¹	200ms

2	100 × 2²	400ms

3	100 × 2³	800ms

4	100 × 2⁴	1600ms



Why Math.min()?

Suppose we retry many times.

100

200

400

800

1600

3200

6400

12800

25600

Eventually, the delay becomes too large.

We don't want to wait forever.

So:

Math.min(calculatedDelay, max)

If

6400

and

max = 5000

Then

Math.min(6400,5000)

↓

5000

The delay never exceeds 5000 ms.

Step 2
const jitter = Math.random() * backoff;

This adds randomness.

Suppose

backoff = 400

Then

Math.random()

returns a number between:

0

and

1

For example:

0.10

0.55

0.90

Multiply by 400:

0.10 × 400 = 40

0.55 × 400 = 220

0.90 × 400 = 360

So

jitter

can be

40

220

360

or any value between 0 and 400.
Step 3
return backoff + jitter;

Suppose

backoff = 400

jitter = 120

Return

520 ms

Another time

backoff = 400

jitter = 280

Return

680 ms

So every client waits a slightly different amount of time.

Why Use Jitter?

Imagine 1,000 users.

Without jitter:

All fail

↓

Everyone waits 400 ms

↓

Everyone retries together

↓

💥 Server receives 1000 requests at the same moment.

With jitter:

User 1 → 410 ms

User 2 → 530 ms

User 3 → 620 ms

User 4 → 700 ms

User 5 → 450 ms

Requests are spread out.

Time →

410
450
530
620
700

The server receives requests gradually instead of all at once.

This avoids the Thundering Herd Problem.

Your Loop
for(let attempt = 0; attempt < 5; attempt++) {
    console.log(
        `Retry ${attempt}: wait ${Math.floor(exponentialBackoff(100, attempt))}ms`
    );
}

Possible output:

Retry 0: wait 145ms

Retry 1: wait 263ms

Retry 2: wait 587ms

Retry 3: wait 1080ms

Retry 4: wait 2105ms

Run it again:

Retry 0: wait 132ms

Retry 1: wait 370ms

Retry 2: wait 475ms

Retry 3: wait 1460ms

Retry 4: wait 2400ms

The numbers change because of jitter.