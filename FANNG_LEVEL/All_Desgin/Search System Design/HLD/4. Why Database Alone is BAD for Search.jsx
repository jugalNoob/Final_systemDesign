4. Why Database Alone is BAD for Search

BAD:

SELECT * FROM products
WHERE title LIKE '%iphone%'

Problems:

slow
full table scan
bad scalability

At millions of rows:

database dies