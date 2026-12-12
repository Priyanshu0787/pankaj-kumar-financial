const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("./index");

test("GET /api/health returns 200 and ok status", async () => {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const url = `http://127.0.0.1:${address.port}/api/health`;

  try {
    const response = await fetch(url);
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.equal(data.status, "ok");
    assert.equal(data.service, "pankaj-kumar-financial-api");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
