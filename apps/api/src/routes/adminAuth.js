const crypto = require("node:crypto");
const express = require("express");
const {
  SESSION_COOKIE_NAME,
  signSessionToken,
  requireAdmin
} = require("../middleware/requireAdmin");

const router = express.Router();

const loginAttemptsByIp = new Map();
const MAX_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = loginAttemptsByIp.get(ip) || { count: 0, resetAt: now + WINDOW_MS };
  if (now > entry.resetAt) {
    loginAttemptsByIp.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  loginAttemptsByIp.set(ip, entry);
  return { allowed: true };
}

function sha256Hex(value) {
  return crypto.createHash("sha256").update(String(value)).digest("hex");
}

function isPasswordMatch(plainPassword, expectedHash) {
  if (!plainPassword || !expectedHash) return false;
  const candidateHash = sha256Hex(plainPassword).toLowerCase();
  const normalizedExpected = String(expectedHash).trim().toLowerCase();
  const a = Buffer.from(candidateHash, "utf8");
  const b = Buffer.from(normalizedExpected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

router.post("/auth/login", (req, res) => {
  const ip = req.ip || req.socket?.remoteAddress || "unknown";
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return res.status(429).json({
      error: "Too many login attempts. Please try again later.",
      retryAfterSeconds: rate.retryAfterSeconds
    });
  }

  const configuredEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const configuredHash = (process.env.ADMIN_PASSWORD_HASH || "").trim();

  if (!configuredEmail || !configuredHash) {
    return res.status(503).json({
      error: "Admin credentials are not configured yet. Set ADMIN_EMAIL and ADMIN_PASSWORD_HASH in .env."
    });
  }

  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");

  if (email !== configuredEmail || !isPasswordMatch(password, configuredHash)) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  const token = signSessionToken(configuredEmail);
  const isProd = process.env.NODE_ENV === "production";

  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    maxAge: 1000 * 60 * 60 * 12
  });

  return res.status(200).json({
    authenticated: true,
    admin: { email: configuredEmail, role: "owner_admin" }
  });
});

router.post("/auth/logout", (_req, res) => {
  const isProd = process.env.NODE_ENV === "production";
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/"
  });
  return res.status(200).json({ authenticated: false });
});

router.get("/auth/me", requireAdmin, (req, res) => {
  return res.status(200).json({
    authenticated: true,
    admin: req.admin
  });
});

module.exports = router;