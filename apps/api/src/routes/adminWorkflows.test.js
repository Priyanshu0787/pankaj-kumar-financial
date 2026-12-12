const crypto = require("node:crypto");
const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../index");
const { notifyAdminOfNewSubmission } = require("../services/notifications");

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

test("GET /api/admin/workflows rejects unauthenticated requests with 401", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/admin/workflows`);
    assert.equal(res.status, 401);
  });
});

test("notification service returns safe unconfigured status when keys are absent", async () => {
  const result = await notifyAdminOfNewSubmission({
    type: "Enquiry",
    referenceCode: "ENQ-TEST01",
    summaryLine: "Test Client (9876543210)"
  });
  assert.equal(result.emailResult.delivered, false);
  assert.equal(result.smsResult.delivered, false);
});

test("GET /api/admin/workflows returns 503 when authenticated and DB is disconnected", async () => {
  const prevEmail = process.env.ADMIN_EMAIL;
  const prevHash = process.env.ADMIN_PASSWORD_HASH;
  const prevSecret = process.env.SESSION_SECRET;

  const testPassword = "TestStrongPassword!2026";
  process.env.ADMIN_EMAIL = "pankajlicbokaro@gmail.com";
  process.env.ADMIN_PASSWORD_HASH = crypto
    .createHash("sha256")
    .update(testPassword)
    .digest("hex");
  process.env.SESSION_SECRET = "unit-test-secret-key";

  try {
    await withServer(async (baseUrl) => {
      const loginRes = await fetch(`${baseUrl}/api/admin/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "pankajlicbokaro@gmail.com",
          password: testPassword
        })
      });
      const cookiePair = (loginRes.headers.get("set-cookie") || "").split(";")[0];

      const wfRes = await fetch(`${baseUrl}/api/admin/workflows`, {
        headers: { Cookie: cookiePair }
      });
      assert.equal(wfRes.status, 503);
    });
  } finally {
    process.env.ADMIN_EMAIL = prevEmail;
    process.env.ADMIN_PASSWORD_HASH = prevHash;
    process.env.SESSION_SECRET = prevSecret;
  }
});