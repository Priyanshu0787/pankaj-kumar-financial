const express = require("express");
const mongoose = require("mongoose");
const { requireAdmin } = require("../middleware/requireAdmin");
const Enquiry = require("../models/Enquiry");
const Appointment = require("../models/Appointment");
const RecruitmentApplication = require("../models/RecruitmentApplication");
const FacilityRating = require("../models/FacilityRating");
const AuditLog = require("../models/AuditLog");
const { notifyUserOfConfirmedSlot } = require("../services/notifications");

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

router.get("/workflows", async (_req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database is not connected yet. Set MONGODB_URI in .env to load workflows."
    });
  }

  try {
    const [enquiries, appointments, applications, ratings] = await Promise.all([
      Enquiry.find().sort({ createdAt: -1 }).lean(),
      Appointment.find().sort({ createdAt: -1 }).lean(),
      RecruitmentApplication.find().sort({ createdAt: -1 }).lean(),
      FacilityRating.find().sort({ createdAt: -1 }).lean()
    ]);

    return res.status(200).json({
      enquiries,
      appointments,
      applications,
      ratings
    });
  } catch (err) {
    console.error("GET /api/admin/workflows failed:", err.message);
    return res.status(500).json({ error: "Failed to load workflows." });
  }
});

router.patch("/workflows/enquiries/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }

  try {
    const allowed = {};
    for (const key of ["status", "adminNotes", "followUpDate"]) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, key)) {
        allowed[key] = req.body[key];
      }
    }

    const updated = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { $set: allowed },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "Enquiry not found." });

    await recordAudit(
      req.admin.email,
      "ENQUIRY_UPDATED",
      "Enquiry",
      updated._id,
      `Updated enquiry ${updated.referenceCode} -> status=${updated.status}`
    );
    return res.status(200).json({ enquiry: updated });
  } catch (err) {
    console.error("PATCH /api/admin/workflows/enquiries/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to update enquiry." });
  }
});

router.patch("/workflows/appointments/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }

  try {
    const allowed = {};
    for (const key of ["status", "confirmedDate", "confirmedSlot", "adminNotes"]) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, key)) {
        allowed[key] = req.body[key];
      }
    }

    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { $set: allowed },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "Appointment not found." });

    let notificationOutcome = null;
    if (updated.status === "Confirmed" && !updated.userConfirmedNotifiedAt) {
      const dateLabel = updated.confirmedDate || updated.preferredDate;
      const slotLabel = updated.confirmedSlot || updated.preferredSlot;
      notificationOutcome = await notifyUserOfConfirmedSlot({
        recipientName: updated.name,
        email: updated.email,
        phone: updated.phone,
        referenceCode: updated.referenceCode,
        dateLabel,
        slotLabel,
        contextLabel: "appointment request"
      });
      await Appointment.updateOne(
        { _id: updated._id },
        { $set: { userConfirmedNotifiedAt: new Date() } }
      );
      updated.userConfirmedNotifiedAt = new Date();
    }

    await recordAudit(
      req.admin.email,
      "APPOINTMENT_UPDATED",
      "Appointment",
      updated._id,
      `Updated appointment ${updated.referenceCode} -> status=${updated.status}`
    );

    return res.status(200).json({ appointment: updated, notificationOutcome });
  } catch (err) {
    console.error("PATCH /api/admin/workflows/appointments/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to update appointment." });
  }
});

router.patch("/workflows/recruitment/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }

  try {
    const allowed = {};
    for (const key of [
      "stage",
      "scheduledDate",
      "scheduledSlot",
      "followUpDate",
      "privateNotes"
    ]) {
      if (Object.prototype.hasOwnProperty.call(req.body || {}, key)) {
        allowed[key] = req.body[key];
      }
    }

    const updated = await RecruitmentApplication.findByIdAndUpdate(
      req.params.id,
      { $set: allowed },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "Recruitment application not found." });

    let notificationOutcome = null;
    if (updated.stage === "Meeting scheduled" && !updated.userMeetingNotifiedAt) {
      notificationOutcome = await notifyUserOfConfirmedSlot({
        recipientName: updated.fullName,
        email: updated.email,
        phone: updated.mobileNumber,
        referenceCode: updated.referenceCode,
        dateLabel: updated.scheduledDate || "To be confirmed by phone",
        slotLabel: updated.scheduledSlot || "Office hours (Mon-Sat, 10 AM-6 PM)",
        contextLabel: "advisor discussion meeting"
      });
      await RecruitmentApplication.updateOne(
        { _id: updated._id },
        { $set: { userMeetingNotifiedAt: new Date() } }
      );
      updated.userMeetingNotifiedAt = new Date();
    }

    await recordAudit(
      req.admin.email,
      "RECRUITMENT_STAGE_UPDATED",
      "RecruitmentApplication",
      updated._id,
      `Updated candidate ${updated.referenceCode} -> stage=${updated.stage}`
    );

    return res.status(200).json({ application: updated, notificationOutcome });
  } catch (err) {
    console.error("PATCH /api/admin/workflows/recruitment/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to update recruitment application." });
  }
});

router.patch("/workflows/ratings/:id", async (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({ error: "Database is not connected yet." });
  }

  try {
    const isApprovedForPublic = Boolean(req.body && req.body.isApprovedForPublic);
    const updated = await FacilityRating.findByIdAndUpdate(
      req.params.id,
      { $set: { isApprovedForPublic } },
      { new: true, runValidators: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: "Facility rating not found." });

    await recordAudit(
      req.admin.email,
      "FACILITY_RATING_MODERATED",
      "FacilityRating",
      updated._id,
      `Rating ${updated._id} (${updated.ratingStars} stars) -> isApprovedForPublic=${updated.isApprovedForPublic}`
    );

    return res.status(200).json({ rating: updated });
  } catch (err) {
    console.error("PATCH /api/admin/workflows/ratings/:id failed:", err.message);
    return res.status(400).json({ error: "Failed to moderate facility rating." });
  }
});

module.exports = router;