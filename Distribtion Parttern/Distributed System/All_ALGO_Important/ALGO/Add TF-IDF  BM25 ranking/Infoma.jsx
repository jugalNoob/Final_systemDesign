Perfect—this is exactly the step that takes you from basic search → interview-level / real-world search systems.

You already understand inverted index. Now we add ranking, which answers:

“Which result is most relevant?”

🧠 1. Why ranking is needed

If user searches:

"apple banana"

Docs:

Doc1: apple banana
Doc2: apple apple apple
Doc3: banana mango

All match—but which is best?

👉 That’s where ranking comes in.

📊 2. TF-IDF (Foundation concept)
👉 TF-IDF
Formula:
TF (Term Frequency) → how often word appears in doc
IDF (Inverse Document Frequency) → how rare word is globally

👉 Score = TF × IDF

🔥 Intuition


| Word      | Meaning                 |
| --------- | ----------------------- |
| "apple"   | common → less important |
| "quantum" | rare → more important   |




