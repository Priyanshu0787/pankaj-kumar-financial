const express = require("express");
const mongoose = require("mongoose");
const { requireAdmin } = require("../middleware/requireAdmin");
const BusinessProfile = require("../models/BusinessProfile");
const ServiceItem = require("../models/ServiceItem");
const AchievementItem = require("../models/AchievementItem");
const FaqItem = require("../models/FaqItem");
const AuditLog = require("../models/AuditLog");
const { uploadAchievementImage } = require("../services/mediaStorage");

const router = express.Router();
router.use(requireAdmin);

function isDbConnected() {
  return mongoose.connection && mongoose.connection.readyState === 1;
}

async function recordAudit(actorEmail, action, targetType, targetId, summary) {
  if (!isDbConnected()) return;
  await AuditLog.create({
    actorEmail,
    action,
    targetType,
    targetId: String(targetId || "n/a"),
    summary
  });
}

router.post("/cms/media/upload", async (req, res) => {
  const { mimeType, base64Data } = req.body || {};
  const result = await uploadAchievementImage({ mimeType, base64Data });

  if (!result.uploaded) {
    return res.status(result.statusCode || 400).json({ error: result.error });
  }

  await recordAudit(
    req.admin.email,
    "ACHIEVEMENT_MEDIA_UPLOADED",
    "AchievementItem",
    result.mediaPublicId || "cloud",
    "Uploaded redacted achievement image to cloud media"
  );

  return res.status(201).json({
    mediaUrl: result.mediaUrl,
    mediaPublicId: result.mediaPublicId
  });
});

router.get("/cms/overview", async (_req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database is not connected yet. Set MONGODB_URI in .env to load CMS records."
    });
  }

  try {
    const [profile, services, achievements, faqs, auditLogs] = await Promise.all([
      BusinessProfile.findOne().lean(),
      ServiceItem.find().sort({ sortOrder: 1, createdAt: 1 }).lean(),
      AchievementItem.find().sort({ sortOrder: 1, createdAt: -1 }).lean(),
      FaqItem.find().sort({ sortOrder: 1, createdAt: 1 }).lean(),
      AuditLog.find().sort({ createdAt: -1 }).limit(30).lean()
    ]);

    return res.status(200).json({
      profile,
      services,
      achievements,
      faqs,
      auditLogs
    });
  } catch (err) {
    console.error("GET /api/admin/cms/overview failed:", err.message);
    return res.status(500).json({ error: "Failed to load CMS overview." });
  }
});

router.put("/cms/profile", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }

  try {
    const allowed = {};
    const fields = [
      "businessName",
      "advisorName",
      "city",
      "state",
      "addressLine",
      "phone",
      "email",
      "officeHours",
      "licSinceYear",
      "mdrtYearsSpan",
      "mdrtConsecutiveYears",
      "verificationStatus",
      "disclaimerText"
    ];
    for (const key of fields) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, key)) {
        allowed[key] = req.body[key];
      }
    }

    const updated = await BusinessProfile.findOneAndUpdate(
      {},
      { $set: allowed },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    await recordAudit(
      req.admin.email,
      "PROFILE_UPDATED",
      "BusinessProfile",
      updated._id,
      "Updated business profile and verification status"
    );

    return res.status(200).json({ profile: updated });
  } catch (err) {
    console.error("PUT /api/admin/cms/profile failed:", err.message);
    return res.status(400).json({ error: "Failed to update business profile." });
  }
});

router.post("/cms/services", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const created = await ServiceItem.create(req.body || {});
    await recordAudit(
      req.admin.email,
      "SERVICE_CREATED",
      "ServiceItem",
      created._id,
      `Created service: ${created.title}`
    );
    return res.status(201).json({ service: created });
  } catch (err) {
    console.error("POST /api/admin/cms/services failed:", err.message);
    return res.status(400).json({ error: "Failed to create service item." });
  }
});

router.patch("/cms/services/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const updated = await ServiceItem.findByIdAndUpdate(
      req.params.id,
      { $set: req.body || {} },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "Service item not found." });

    await recordAudit(
      req.admin.email,
      "SERVICE_UPDATED",
      "ServiceItem",
      updated._id,
      `Updated service: ${updated.title}`
    );
    return res.status(200).json({ service: updated });
  } catch (err) {
    console.error("PATCH /api/admin/cms/services/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to update service item." });
  }
});

router.delete("/cms/services/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const deleted = await ServiceItem.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ error: "Service item not found." });

    await recordAudit(
      req.admin.email,
      "SERVICE_DELETED",
      "ServiceItem",
      deleted._id,
      `Deleted service: ${deleted.title}`
    );
    return res.status(200).json({ deleted: true, id: deleted._id });
  } catch (err) {
    console.error("DELETE /api/admin/cms/services/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to delete service item." });
  }
});

router.post("/cms/achievements", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const created = await AchievementItem.create(req.body || {});
    await recordAudit(
      req.admin.email,
      "ACHIEVEMENT_CREATED",
      "AchievementItem",
      created._id,
      `Created achievement: ${created.title} (${created.verificationStatus})`
    );
    return res.status(201).json({ achievement: created });
  } catch (err) {
    console.error("POST /api/admin/cms/achievements failed:", err.message);
    return res.status(400).json({ error: "Failed to create achievement item." });
  }
});

router.patch("/cms/achievements/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const updated = await AchievementItem.findByIdAndUpdate(
      req.params.id,
      { $set: req.body || {} },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "Achievement item not found." });

    await recordAudit(
      req.admin.email,
      "ACHIEVEMENT_UPDATED",
      "AchievementItem",
      updated._id,
      `Updated achievement: ${updated.title} (published=${updated.isPublished}, status=${updated.verificationStatus})`
    );
    return res.status(200).json({ achievement: updated });
  } catch (err) {
    console.error("PATCH /api/admin/cms/achievements/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to update achievement item." });
  }
});

router.delete("/cms/achievements/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const deleted = await AchievementItem.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ error: "Achievement item not found." });

    await recordAudit(
      req.admin.email,
      "ACHIEVEMENT_DELETED",
      "AchievementItem",
      deleted._id,
      `Deleted achievement: ${deleted.title}`
    );
    return res.status(200).json({ deleted: true, id: deleted._id });
  } catch (err) {
    console.error("DELETE /api/admin/cms/achievements/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to delete achievement item." });
  }
});

router.post("/cms/faqs", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const created = await FaqItem.create(req.body || {});
    await recordAudit(
      req.admin.email,
      "FAQ_CREATED",
      "FaqItem",
      created._id,
      `Created FAQ: ${created.question}`
    );
    return res.status(201).json({ faq: created });
  } catch (err) {
    console.error("POST /api/admin/cms/faqs failed:", err.message);
    return res.status(400).json({ error: "Failed to create FAQ item." });
  }
});

router.patch("/cms/faqs/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const updated = await FaqItem.findByIdAndUpdate(
      req.params.id,
      { $set: req.body || {} },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "FAQ item not found." });

    await recordAudit(
      req.admin.email,
      "FAQ_UPDATED",
      "FaqItem",
      updated._id,
      `Updated FAQ: ${updated.question}`
    );
    return res.status(200).json({ faq: updated });
  } catch (err) {
    console.error("PATCH /api/admin/cms/faqs/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to update FAQ item." });
  }
});

router.delete("/cms/faqs/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }
  try {
    const deleted = await FaqItem.findByIdAndDelete(req.params.id).lean();
    if (!deleted) return res.status(404).json({ error: "FAQ item not found." });

    await recordAudit(
      req.admin.email,
      "FAQ_DELETED",
      "FaqItem",
      deleted._id,
      `Deleted FAQ: ${deleted.question}`
    );
    return res.status(200).json({ deleted: true, id: deleted._id });
  } catch (err) {
    console.error("DELETE /api/admin/cms/faqs/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to delete FAQ item." });
  }
});

module.exports = router;