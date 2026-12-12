const crypto = require("node:crypto");
const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const app = require("../index");
const { validateImagePayload } = require("../services/mediaStorage");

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

test("validateImagePayload rejects unsupported MIME types and accepts valid small PNG", () => {
  const bad = validateImagePayload({
    mimeType: "application/pdf",
    base64Data: Buffer.from("fake").toString("base64")
  });
  assert.equal(bad.valid, false);

  const ok = validateImagePayload({
    mimeType: "image/png",
    base64Data: Buffer.from("tiny-redacted-trophy-image").toString("base64")
  });
  assert.equal(ok.valid, true);
});

test("GET /api/admin/cms/overview rejects unauthenticated requests with 401", async () => {
  await withServer(async (baseUrl) => {
    const res = await fetch(`${baseUrl}/api/admin/cms/overview`);
    assert.equal(res.status, 401);
  });
});

test("GET /api/admin/cms/overview returns 503 when authenticated but DB disconnected", async () => {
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
      const cookiePair = (loginRes.headers.get("set-cookie") || "").split(";")[0];

      const cmsRes = await fetch(`${baseUrl}/api/admin/cms/overview`, {
        headers: { Cookie: cookiePair }
      });
      assert.equal(cmsRes.status, 503);
    });
  } finally {
    process.env.ADMIN_EMAIL = prevEmail;
    process.env.ADMIN_PASSWORD_HASH = prevHash;
    process.env.SESSION_SECRET = prevSecret;
  }
});