const crypto = require("node:crypto");

const SESSION_COOKIE_NAME = "pkfs_admin_session";

function getSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim()) {
    return process.env.SESSION_SECRET.trim();
  }
  return "dev-only-insecure-session-secret-change-in-env";
}

function signSessionToken(email, ttlMs = 1000 * 60 * 60 * 12) {
  const payload = Buffer.from(
    JSON.stringify({
      email: String(email).trim().toLowerCase(),
      role: "owner_admin",
      exp: Date.now() + ttlMs
    })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!parsed || typeof parsed.exp !== "number" || Date.now() > parsed.exp) {
      return null;
    }
    if (!parsed.email || parsed.role !== "owner_admin") {
      return null;
    }
    return { email: parsed.email, role: parsed.role };
  } catch (_err) {
    return null;
  }
}

function requireAdmin(req, res, next) {
  const rawToken = req.cookies && req.cookies[SESSION_COOKIE_NAME];
  const session = verifySessionToken(rawToken);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized. Admin sign-in required." });
  }
  req.admin = session;
  return next();
}

module.exports = {
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifySessionToken,
  requireAdmin
};