Remember this flow
FIRST REQUEST

Client ── GET ──→ Server
Client ← 200 + ETag ─ Server
          ↓
       "abc123"


SECOND REQUEST

Client ── GET + If-None-Match "abc123" ──→ Server
                                            ↓
                                      Compare ETag
                                            ↓
                              Same? ── YES ──→ 304

So your statement can be corrected to:

ETag lets the client tell the server which version of a resource it already has. If the ETag hasn't changed, the server returns 304 Not Modified instead of sending the resource again.


This saves bandwidth and response payload,
 especially for frequently requested GET APIs.