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

test("GET /api/content returns default office profile when DB is not connected", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/content`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.profile.phone, "9931178910");
  });
});

test("POST /api/enquiries rejects invalid payload with 400", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "X", phone: "123", consent: false })
    });
    assert.equal(res.status, 400);
  });
});

test("POST /api/recruitment-applications rejects missing consent with 400", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/recruitment-applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Neha Kumari",
        mobileNumber: "9876543210",
        cityLocality: "Bokaro Steel City",
        consentToContact: false
      })
    });
    assert.equal(res.status, 400);
  });
});