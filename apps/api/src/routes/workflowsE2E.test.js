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

test("POST /api/appointments validates required slot fields", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/appointments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Ramesh Kumar",
        phone: "9876543210",
        serviceCategory: "lic_life_insurance",
        consent: true
      })
    });
    assert.equal(res.status, 400);
  });
});

test("POST /api/recruitment-applications rejects missing consent", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/recruitment-applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Anita Sharma",
        mobileNumber: "9876543210",
        cityLocality: "Sector 4, Bokaro Steel City",
        consentToContact: false
      })
    });
    assert.equal(res.status, 400);
  });
});

test("POST /api/facility-ratings rejects out-of-range star count", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/facility-ratings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        reviewerName: "Suresh Prasad",
        ratingStars: 6,
        facilityAspect: "office_assistance",
        consentGiven: true
      })
    });
    assert.equal(res.status, 400);
  });
});

test("GET /api/facility-ratings returns defaults payload when DB is disconnected", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/facility-ratings`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.source, "defaults");
    assert.ok(Array.isArray(data.ratings));
  });
});