4. Caching Proxy

The proxy stores frequently requested responses.

Client
  ↓
Proxy
  ↓
Has cached response?
 ↙        ↘
YES       NO
 ↓         ↓
Return    Server
cache       ↓
          Proxy
            ↓
         Save cache

Example:

GET /products

First request:

Client → Proxy → Server
               ↓
            Response
               ↓
            Proxy cache

Next request:

Client → Proxy
           ↓
       Cache HIT
           ↓
       Response

The server doesn't need to process the request again.