Proxy vs Reverse Proxy

This is the most important distinction:

FORWARD PROXY

Client → Proxy → Internet
          ↑
      represents
       CLIENT
REVERSE PROXY

Client → Proxy → Backend Servers
          ↑
      represents
       SERVERS
Easy trick 🧠

Forward = protects/represents the client

Reverse = protects/represents the servers

For your Node.js/System Design learning, reverse proxy is the one you should focus on first, especially because it connects directly to Nginx, load balancing, caching, rate limiting, SSL termination, and scaling multiple Node.js servers.