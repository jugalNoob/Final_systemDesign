2. Reverse Proxy

This is very important for backend/system design.

Client
   ↓
Reverse Proxy
   ↓
┌──────────┬──────────┐
Server 1   Server 2   Server 3

The proxy sits in front of your servers.

Examples include Nginx, HAProxy, and cloud load-balancing/reverse-proxy services.

It can:

Client
  ↓
Nginx
  ├──→ Node.js Server 1
  ├──→ Node.js Server 2
  └──→ Node.js Server 3

The client doesn't need to know which Node.js server handles the request.

Remember:

Reverse proxy = server side