console.log('jugal sharma')

console.log(Math.pow(2,2))

console.log(Math.pow(2,3)) // 2*2*2

console.log(2**3)

| Parameter | Meaning        |      Example |
| --------- | -------------- | -----------: |
| `base`    | Starting delay |    `1000 ms` |
| `attempt` | Retry number   | `0, 1, 2...` |
| `max`     | Maximum delay  |   `10000 ms` |


When you call:

jitter(1000, i, 10000)

you are saying:

base    = 1000
attempt = i
max     = 10000


jitter(1000, i, 10000)

you are saying:

base    = 1000
attempt = i
max     = 10000

2. Calculate exponential delay


let first = base * Math.pow(2, attempt);

This is the important part.

Math.pow(2, attempt) means:

2 ^ attempt

So if base = 1000:

Attempt 0
1000 * Math.pow(2, 0)
1000 × 1
= 1000
Attempt 1
1000 * Math.pow(2, 1)
1000 × 2
= 2000
Attempt 2
1000 * Math.pow(2, 2)
1000 × 4
= 4000
Attempt 3
1000 * Math.pow(2, 3)
1000 × 8
= 8000
Attempt 4
1000 * Math.pow(2, 4)
1000 × 16
= 16000

So:

attempt    first
   0       1000
   1       2000
   2       4000
   3       8000
   4       16000
   5       32000

This is called exponential backoff.





3. Don't exceed maximum
let min = Math.min(first, max);

Here Math.min() chooses the smaller number.

Your maximum is:

max = 10000

So:

first    max     min
1000     10000   1000
2000     10000   2000
4000     10000   4000
8000     10000   8000
16000    10000   10000
32000    10000   10000

Therefore, the delay can 
never go above 10000.




4. Generate random number

let rand = Math.floor(Math.random() * min);

Break this into pieces.

So Random autoMatic generated 0 to 
1 under value 



Math.random()

Generates a 
random decimal between:

0 and less than 1

Example:

0.21
0.73
0.45
0.91

Multiply by min

Suppose:

min = 4000

and:

Math.random() = 0.73

Then:

0.73 × 4000
= 2920
Math.floor()

Removes the decimal:

Math.floor(2920.8)

becomes:

2920

So:

let rand = Math.floor(Math.random() * min);

produces a random integer:

0 → min - 1



Then jitter adds randomness:

attempt 0 → random 0–999 ms
attempt 1 → random 0–1999 ms
attempt 2 → random 0–3999 ms
attempt 3 → random 0–7999 ms
attempt 4+ → random 0–9999 ms

So the purpose is:

Retry → wait longer each time → add random delay → avoid many clients retrying at