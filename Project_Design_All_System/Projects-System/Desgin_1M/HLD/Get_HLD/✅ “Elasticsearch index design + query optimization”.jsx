Perfect 🔥 — this is where most candidates struggle, and where you can stand out.

I’ll give you a production-grade Elasticsearch design for your system (students/search/feed style) with:

✅ Index design
✅ Sharding strategy
✅ Query optimization
✅ Real interview answers
🧠 1️⃣ What Elasticsearch Is Doing in Your System

👉 In your design:

API → Redis → Elasticsearch → Mongo (fallback)


👉 So ES must:

Handle 1M reads/sec
Support fast filtering + sorting
Be horizontally scalable
🧱 2️⃣ INDEX DESIGN (VERY IMPORTANT)
🎯 Example: students index
{
  "studentId": "uuid",
  "name": "Jugal Sharma",
  "age": 22,
  "city": "Srinagar",
  "skills": ["nodejs", "redis", "kafka"],
  "createdAt": "2026-03-27T10:00:00Z"
}

🔥 Mapping (Optimized)
{
  "mappings": {
    "properties": {
      "studentId": { "type": "keyword" },
      "name": {
        "type": "text",
        "fields": {
          "keyword": { "type": "keyword" }
        }
      },
      "age": { "type": "integer" },
      "city": { "type": "keyword" },
      "skills": { "type": "keyword" },
      "createdAt": { "type": "date" }
    }
  }
}

🧠 Why This Design?



| Field     | Type           | Reason           |
| --------- | -------------- | ---------------- |
| studentId | keyword        | exact lookup     |
| name      | text + keyword | search + sorting |
| city      | keyword        | filtering        |
| skills    | keyword        | fast filtering   |
| createdAt | date           | sorting          |




🔥 3️⃣ SHARDING STRATEGY
👉 Index settings:
Shards: 20–50
Replicas: 1–2

Example:
students index:
   30 primary shards
   1 replica → total 60 shards

🧠 Why?
More shards → more parallel reads
Replicas → high availability + more read throughput
⚡ 4️⃣ QUERY DESIGN (CRITICAL)
🔹 1. FAST FILTER QUERY (Most Common)
{
  "query": {
    "bool": {
      "filter": [
        { "term": { "city": "Srinagar" } },
        { "term": { "skills": "nodejs" } }
      ]
    }
  }
}

🔥 Why use filter?
No scoring → faster
Cached internally
🔹 2. SEARCH QUERY (Text Search)
{
  "query": {
    "match": {
      "name": "jugal"
    }
  }
}

🔹 3. SORT + PAGINATION (IMPORTANT)
{
  "size": 10,
  "sort": [
    { "createdAt": "desc" }
  ]
}

❌ Avoid:
from: 100000 ❌ (slow)

✅ Use:
search_after ✅

⚡ 5️⃣ PAGINATION (VERY IMPORTANT)
❌ Bad:
from + size


👉 Slow for large data

✅ Good:
{
  "size": 10,
  "search_after": ["2026-03-27T10:00:00Z"]
}


✔ Scales to millions

🔥 6️⃣ PERFORMANCE OPTIMIZATIONS
⚡ 1. Use _source filtering
"_source": ["name", "city"]


✔ Reduce payload size

⚡ 2. Avoid heavy aggregations

❌ Bad:

group by large dataset

⚡ 3. Use doc_values (default)

✔ Fast sorting/filtering

⚡ 4. Index only required fields

❌ Don’t store everything
✔ Keep index small

⚡ 5. Refresh Interval Optimization

👉 Default:

1 second


👉 For high write:

5–30 seconds


✔ Better throughput

⚠️ 7️⃣ COMMON MISTAKES
🔴 1. Using text for filtering

❌

city: text


👉 Slow

🔴 2. Too Few Shards

❌

5 shards for 1M traffic


👉 Bottleneck

🔴 3. Deep Pagination

❌

page 10000

🔴 4. Large Documents

❌

Store full JSON


👉 Slows search

🚀 8️⃣ FINAL ARCHITECTURE FLOW
GET /students

→ Redis
   ├ Hit → return
   └ Miss
        ↓
→ Elasticsearch
   ├ Filter + sort
   ├ search_after pagination
   ↓
→ Cache result (Redis)

🎯 9️⃣ FAANG-LEVEL ANSWER

👉
“I design Elasticsearch indexes with keyword fields for filtering and text fields for search. I use 20–50 shards with replicas for scalability and availability. Queries use filter context instead of scoring for performance, and pagination is handled using search_after to avoid deep pagination issues. I also minimize payload size using source filtering.”

🏁 FINAL INSIGHT

👉 Elasticsearch performance = index design + query design

NOT just cluster size ❗