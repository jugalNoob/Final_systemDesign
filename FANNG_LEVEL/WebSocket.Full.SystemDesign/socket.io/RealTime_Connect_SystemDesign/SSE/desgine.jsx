3. SSE (Server-Sent Events)

CLIENT (Browser)                      SERVER (Stock API)
   |                                     |
   |-- 1. Subscribe to Stream ---------->|
   |                                     |
   |<-- 2. "Price: $153" (Stream) -------|
   |<-- 3. "Price: $153.5" (Stream) -----|
   |<-- 4. "Price: $154" (Stream) -------|
   |      (Connection stays open)        |


   SSE	Low	Excellent	Stock Tickers, News feeds, Social alerts.