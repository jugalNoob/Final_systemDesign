Great—this is one of the core ideas behind search ranking.
If you understand this properly, you’re thinking like a search engineer.

🧠 What is PageRank
👉 Simple idea:

A web page is important if other important pages link to it.

Not all links are equal:

Link from a popular page = strong vote
Link from a random page = weak vote
🌐 1. Intuition (Real-world analogy)

Think of it like:

Websites = people
Links = recommendations

If many trusted people recommend you → you are important.

🔁 2. Core Formula

The PageRank of a page is:


PR(A)=(1−d)+d×∑(C(Ti​)PR(Ti​)​)


Where:

d = damping factor (~0.85)
T
i
	​

 = pages linking to A
C(T
i
	​

) = number of outgoing links from page T
i
	​

⚡ 3. Step-by-Step Example

Let’s take 3 pages:

A → B
B → C
C → A
Step 1: Initialize

Start with equal rank:

PR(A) = 1
PR(B) = 1
PR(C) = 1
Step 2: Apply formula

Using:

d = 0.85
🔹 PR(A)

Only C links to A:

PR(A)=(1−0.85)+0.85×(PR(C)/1)

PR(A)=0.15+0.85×1=1


🔹 PR(B)

A links to B:

PR(B)=0.15+0.85×(PR(A)/1)=1


🔹 PR(C)

B links to C:

PR(C)=0.15+0.85×(PR(B)/1)=1




👉 In this simple cycle → all equal

🔥 4. More Real Example
A → B, C
B → C
C → A

Now importance flows unevenly.

C gets more links → higher rank
A distributes its rank → weaker influence
⚙️ 5. Algorithm Steps (General)
Step 1: Initialize
PR(page) = 1 / N
Step 2: Iterate

Repeat 20–100 times:

PR(page) = (1 - d) + d × sum(incoming links)
Step 3: Converge

Stop when values stabilize


