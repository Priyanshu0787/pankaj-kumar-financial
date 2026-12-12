const crypto = require("node:crypto");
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

test("GET /api/admin/auth/me returns 401 when unauthenticated", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/admin/auth/me`);
    assert.equal(res.status, 401);
  });
});

test("POST /api/admin/auth/login sets httpOnly session cookie and allows /auth/me", async () => {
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
      assert.equal(loginRes.status, 200);
      const setCookie = loginRes.headers.get("set-cookie") || "";
      assert.ok(setCookie.includes("HttpOnly"));

      const cookiePair = setCookie.split(";")[0];
      const meRes = await fetch(`${baseUrl}/api/admin/auth/me`, {
        headers: { Cookie: cookiePair }
      });
      assert.equal(meRes.status, 200);
      const meBody = await meRes.json();
      assert.equal(meBody.authenticated, true);
    });
  } finally {
    process.env.ADMIN_EMAIL = prevEmail;
    process.env.ADMIN_PASSWORD_HASH = prevHash;
    process.env.SESSION_SECRET = prevSecret;
  }
});