5. Important APIs

Create Short URL

POST /shorten

Request:

{
  "url":"https://amazon.com/product/iphone"
}

Response:

{
  "shortUrl":"short.ly/aX92K"
}
Redirect API

GET /aX92K

Response:

301 Redirect

Analytics API

GET /analytics/aX92K