1. Short Polling (Your Current Design)
The client is the "annoying kid" in the car asking "Are we there yet?" every 2 seconds.


CLIENT (Browser)                      SERVER (Stock API)
   |                                     |
   |-- 1. "Any new prices?" (GET) ------>|
   |<-- "No, still $150" (200 OK) -------|
   |                                     |
   | (Wait 2 seconds...)                 |
   |                                     |
   |-- 2. "Any new prices?" (GET) ------>|
   |<-- "Yes! It's $151" (200 OK) -------|
   |                                     |
   | (Wait 2 seconds...)                 |


   

   Client (Browser/App)                     Server
-------------------                     --------
     |                                     |
     |--- HTTP Request ------------------->|  (Check update?)
     |                                     |
     |<-- Response: No Update -------------|  
     |                                     |
     |--- wait 2 seconds ------------------|
     |                                     |
     |--- HTTP Request ------------------->|  (Check update?)
     |                                     |
     |<-- Response: Update Data -----------|
     |                                     |
     |--- wait 2 seconds ------------------|
     |                                     |
     |--- HTTP Request ------------------->|


     5️⃣ Why Short Polling Is Inefficient (Explain Using Diagram)
Problems

Many unnecessary requests

High latency (max = polling interval)

CPU + bandwidth waste

Bad at scale

Example

If:

10,000 clients

Poll every 2 seconds

➡️ 5,000 requests/sec even if NO data changes



7️⃣ Interview One-Liner (Very Important)

“Short polling is simple but inefficient because
 the client repeatedly checks the server at fixed intervals, even when no data has changed.”