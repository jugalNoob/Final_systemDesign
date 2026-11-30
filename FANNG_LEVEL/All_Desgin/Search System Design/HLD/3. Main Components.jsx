3. Main Components
A. Search API

Handles:

GET /search?q=iphone

Responsibilities:

validation
auth
rate limit
query parsing
B. Search Engine

Usually:

Elasticsearch
Apache Solr

Purpose:

fast text searching
C. Database

Stores original data.

Examples:

MongoDB
PostgreSQL

Search engine stores indexed copy.

D. Cache Layer

Usually:

Redis

Stores:

popular searches
frequently viewed items