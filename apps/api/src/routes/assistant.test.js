const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../index");

async function withServer(fn) {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test("POST /api/assistant/query returns 503 when RAG_ENABLED is not true", async () => {
  const prev = process.env.RAG_ENABLED;
  process.env.RAG_ENABLED = "false";
  try {
    await withServer(async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/assistant/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: "What are the office hours?" })
      });
      assert.equal(res.status, 503);
    });
  } finally {
    process.env.RAG_ENABLED = prev;
  }
});

test("POST /api/assistant/query returns grounded answer and citations when RAG_ENABLED=true", async () => {
  const prev = process.env.RAG_ENABLED;
  process.env.RAG_ENABLED = "true";
  try {
    await withServer(async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/assistant/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: "Where is the Bokaro office and what are office hours?" })
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.enabled, true);
      assert.ok(Array.isArray(data.citations) && data.citations.length > 0);
    });
  } finally {
    process.env.RAG_ENABLED = prev;
  }
});