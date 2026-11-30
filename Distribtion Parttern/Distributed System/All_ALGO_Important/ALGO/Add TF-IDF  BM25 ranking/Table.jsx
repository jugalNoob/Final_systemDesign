🔥 6. TF-IDF vs BM25 (Interview Answer)


| Feature      | TF-IDF | BM25 (Better) |
| ------------ | ------ | ------------- |
| Simplicity   | Easy   | Medium        |
| Accuracy     | Medium | High          |
| Long docs    | Bad    | Good          |
| Industry use | Basic  | Standard      |



🚀 7. REAL SYSTEM DESIGN (HOW YOU USE THIS)
Architecture:
API → Kafka → Consumer → Build Index → Store in Elasticsearch
Query Flow:
User Search → API → Elasticsearch → BM25 ranking → Results
🧠 FINAL INTERVIEW INSIGHT

If interviewer asks:

“How does search ranking work?”

Answer:

“We use an inverted index for fast lookup, and ranking is done using BM25 which improves over TF-IDF by handling term frequency saturation and document length normalization.”