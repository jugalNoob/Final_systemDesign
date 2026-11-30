2. WHAT HAPPENS WHEN YOU TYPE A WEBSITE?

Example:

www.youtube.com

Now understand the FULL FLOW.

STEP 1 — USER TYPES URL

You type:

https://www.youtube.com

Browser starts processing.

Browser checks:

Is URL valid?

HTTPS or HTTP?

Is website cached already?


STEP 2 — DNS LOOKUP (VERY IMPORTANT)

..Humans remember:

youtube.com

..But computers use:

142.250.xx.xx

..So browser asks:

"What is IP address of youtube.com?"

This process is called:

DNS (Domain Name System)

Like Internet Phonebook.




Browser
   │
   ▼
Local Cache
   │
   ▼
Router Cache
   │
   ▼
ISP DNS Resolver
   │
   ▼
Root DNS Server
   │
   ▼
.com TLD Server
   │
   ▼
Authoritative DNS Server
   │
   ▼
Returns IP Address


Example:

youtube.com -> 142.250.183.206

Now browser knows where to connect.

STEP 3 — TCP CONNECTION

Now browser creates connection with server.

Using:

TCP/IP Protocol

Internet foundation.



Client  -----------------> Server
         SYN

Client  <----------------- Server
       SYN-ACK

Client  -----------------> Server
          ACK





Now connection established.

WHY TCP IMPORTANT?

TCP guarantees:

Ordered packets
Reliable delivery
Error checking
Retry missing packets

Without TCP:

Video broken
Files corrupted
Messages incomplete


STEP 4 — TLS / HTTPS SECURITY

If website uses HTTPS:

Browser and server create encrypted connection.

Using:

TLS/SSL
HTTPS FLOW
Browser asks:
"Can we talk securely?"

Server sends:
- SSL Certificate
- Public Key

Browser verifies certificate.

Both create encrypted session key.

Now hacker cannot easily read data.


WHY HTTPS IMPORTANT?

Without HTTPS:

Password visible
Bank data exposed
Cookies stolen

With HTTPS:

Encrypted communication


STEP 5 — HTTP REQUEST

Now browser sends request.

Example:

GET / HTTP/1.1
Host: youtube.com
REQUEST FLOW
Browser
   │
   ▼
ISP
   │
   ▼
Routers
   │
   ▼
CDN / Load Balancer
   │
   ▼
Application Server
WHAT IS PACKET?

Internet breaks data into small pieces.

Called:

Packets

Example:

Video = millions of packets

Each packet contains:

Source IP
Destination IP
Data
Sequence Number

Routers move packets across internet.


Routers are traffic managers.

They decide:

Best path to destination

Internet does NOT use one fixed path.

Packets can travel:

India -> Dubai -> Europe -> USA

Different packets may take different routes.

HOW ROUTERS DECIDE PATH?

Using:

Routing Protocols

Mainly:

BGP
OSPF
RIP
BGP (Border Gateway Protocol)

VERY IMPORTANT.

BGP controls internet between companies.

Example:

Airtel
Jio
Google
Cloudflare
AWS

All exchange routes using BGP.

INTERNET BACKBONE

Huge companies own backbone networks.

Examples:

Google
Amazon Web Services
Cloudflare
Akamai Technologies

They connect countries using:

Fiber optics
Submarine cables
Satellites
SUBMARINE CABLES

Most internet travels through underwater fiber cables.

NOT satellites mostly.


These cables connect:

India ↔ Europe ↔ USA ↔ Asia

Light travels inside fiber optics.

Very high speed.

STEP 7 — LOAD BALANCER

Large websites have MANY servers.

Example:

YouTube has thousands of servers

Load balancer distributes traffic.

LOAD BALANCER FLOW
Users
  │
  ▼
Load Balancer
 ├── Server 1
 ├── Server 2
 ├── Server 3
 └── Server 4

Benefits:

Prevent overload
High availability
Scalability
STEP 8 — CDN (CONTENT DELIVERY NETWORK)

CDN stores cached files near users.

Example:

YouTube videos
Netflix images
Instagram photos

Companies:

Cloudflare
Akamai Technologies
Fastly
CDN FLOW
User in India
    │
    ▼
Nearest CDN Server
    │
    ▼
Fast response

Without CDN:

India -> USA server every request

Very slow.

STEP 9 — APPLICATION SERVER

Now request reaches backend server.

Example technologies:

Node.js
Nginx
Apache HTTP Server
Express.js

Server processes request.

Example:

Check login
Fetch videos
Process payment
Create post
STEP 10 — DATABASE QUERY

Application talks to database.

Examples:

PostgreSQL
MongoDB
MySQL
Redis
DATABASE FLOW
Application Server
       │
       ▼
Redis Cache
       │
   Cache Miss
       ▼
Database

Redis improves speed.

STEP 11 — SERVER SENDS RESPONSE

Server returns:

HTML
CSS
JavaScript
JSON
Images
Videos

Browser renders website.


