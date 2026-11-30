⚙️ 2. Load Balancing (Least Connections Pattern)
📌 Used in:
API gateway
microservice routing
✅ Node.js Pattern
class LoadBalancer {
  constructor(servers) {
    this.servers = servers.map(s => ({
      url: s,
      connections: 0
    }));
  }

  getServer() {
    this.servers.sort((a, b) => a.connections - b.connections);
    return this.servers[0];
  }

  async handleRequest(request) {
    const server = this.getServer();
    server.connections++;

    try {
      // simulate request
      await fakeCall(server.url, request);
    } finally {
      server.connections--;
    }
  }
}