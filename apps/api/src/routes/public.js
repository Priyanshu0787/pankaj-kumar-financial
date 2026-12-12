const crypto = require("node:crypto");
const express = require("express");
const mongoose = require("mongoose");
const {
  validateEnquiry,
  validateFacilityRating,
  validateRecruitmentApplication
} = require("@pankaj/shared/src/validators");
const BusinessProfile = require("../models/BusinessProfile");
const ServiceItem = require("../models/ServiceItem");
const AchievementItem = require("../models/AchievementItem");
const FaqItem = require("../models/FaqItem");
const Enquiry = require("../models/Enquiry");
const Appointment = require("../models/Appointment");
const RecruitmentApplication = require("../models/RecruitmentApplication");
const FacilityRating = require("../models/FacilityRating");
const { notifyAdminOfNewSubmission } = require("../services/notifications");

const router = express.Router();

function isDbConnected() {
  return mongoose.connection && mongoose.connection.readyState === 1;
}

function makeRef(prefix) {
  return `${prefix}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

router.get("/content", async (_req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(200).json({
        source: "defaults",
        profile: {
          businessName: "Pankaj Kumar Financial Services",
          advisorName: "Pankaj Kumar",
          addressLine: "Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand",
          phone: "9931178910",
          email: "pankajlicbokaro@gmail.com",
          officeHours: "Mon-Sat, 10 AM-6 PM; Sunday closed",
          licSinceYear: 1992,
          mdrtYearsSpan: "2001-2020",
          mdrtConsecutiveYears: 20,
          verificationStatus: "unverified_draft"
        },
        services: [],
        achievements: [],
        faqs: []
      });
    }

    const [profile, services, achievements, faqs] = await Promise.all([
      BusinessProfile.findOne().lean(),
      ServiceItem.find({ isPublished: true }).sort({ sortOrder: 1, createdAt: 1 }).lean(),
      AchievementItem.find({ isPublished: true }).sort({ sortOrder: 1, createdAt: -1 }).lean(),
      FaqItem.find({ isPublished: true }).sort({ sortOrder: 1, createdAt: 1 }).lean()
    ]);

    return res.status(200).json({
      source: "database",
      profile,
      services,
      achievements,
      faqs
    });
  } catch (err) {
    console.error("GET /api/content failed:", err.message);
    return res.status(500).json({ error: "Failed to load public content." });
  }
});

router.post("/enquiries", async (req, res) => {
  const { name, phone, email, serviceCategory, notes, consent } = req.body || {};
  const check = validateEnquiry({
    name,
    phone,
    serviceCategory,
    consent: consent === true
  });

  if (!check.valid) {
    return res.status(400).json({ error: "Validation failed", details: check.errors });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database is not connected yet. Configure MONGODB_URI in .env to save enquiries."
    });
  }

  try {
    const referenceCode = makeRef("ENQ");
    const doc = await Enquiry.create({
      referenceCode,
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : "",
      serviceCategory,
      notes: notes ? String(notes).trim().slice(0, 1000) : "",
      consent: true,
      status: "New"
    });

    const notification = await notifyAdminOfNewSubmission({
      type: "Enquiry",
      referenceCode: doc.referenceCode,
      summaryLine: `${doc.name} (${doc.phone}) - ${doc.serviceCategory}`
    });

    await Enquiry.updateOne({ _id: doc._id }, { $set: { adminNotifiedAt: new Date() } });

    return res.status(201).json({
      id: doc._id,
      referenceCode: doc.referenceCode,
      status: doc.status,
      notification
    });
  } catch (err) {
    console.error("POST /api/enquiries failed:", err.message);
    return res.status(500).json({ error: "Unable to save enquiry." });
  }
});

router.post("/appointments", async (req, res) => {
  const {
    name,
    phone,
    email,
    serviceCategory,
    preferredDate,
    preferredSlot,
    notes,
    consent
  } = req.body || {};

  const check = validateEnquiry({
    name,
    phone,
    serviceCategory,
    consent: consent === true
  });

  const errors = [...check.errors];
  if (!preferredDate || !String(preferredDate).trim()) {
    errors.push("Preferred date is required for an appointment request.");
  }
  if (!preferredSlot || !String(preferredSlot).trim()) {
    errors.push("Preferred time slot is required for an appointment request.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error:
        "Database is not connected yet. Configure MONGODB_URI in .env to save appointment requests."
    });
  }

  try {
    const referenceCode = makeRef("APT");
    const doc = await Appointment.create({
      referenceCode,
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : "",
      serviceCategory,
      preferredDate: String(preferredDate).trim(),
      preferredSlot: String(preferredSlot).trim(),
      notes: notes ? String(notes).trim().slice(0, 1000) : "",
      consent: true,
      status: "Pending"
    });

    const notification = await notifyAdminOfNewSubmission({
      type: "Appointment Request",
      referenceCode: doc.referenceCode,
      summaryLine: `${doc.name} (${doc.phone}) - ${doc.preferredDate} ${doc.preferredSlot}`
    });

    await Appointment.updateOne({ _id: doc._id }, { $set: { adminNotifiedAt: new Date() } });

    return res.status(201).json({
      id: doc._id,
      referenceCode: doc.referenceCode,
      status: doc.status,
      notice: "Recorded as an appointment request; confirmation occurs upon office acceptance.",
      notification
    });
  } catch (err) {
    console.error("POST /api/appointments failed:", err.message);
    return res.status(500).json({ error: "Unable to save appointment request." });
  }
});

router.post("/recruitment-applications", async (req, res) => {
  const {
    fullName,
    mobileNumber,
    cityLocality,
    email,
    qualification,
    occupation,
    preferredContactTime,
    message,
    consentToContact
  } = req.body || {};

  const check = validateRecruitmentApplication({
    fullName,
    mobileNumber,
    cityLocality,
    consentToContact: consentToContact === true
  });

  if (!check.valid) {
    return res.status(400).json({ error: "Validation failed", details: check.errors });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error:
        "Database is not connected yet. Configure MONGODB_URI in .env to save advisor applications."
    });
  }

  try {
    const referenceCode = makeRef("ADV");
    const doc = await RecruitmentApplication.create({
      referenceCode,
      fullName: String(fullName).trim(),
      mobileNumber: String(mobileNumber).trim(),
      cityLocality: String(cityLocality).trim(),
      email: email ? String(email).trim() : "",
      qualification: qualification ? String(qualification).trim() : "",
      occupation: occupation ? String(occupation).trim() : "",
      preferredContactTime: preferredContactTime ? String(preferredContactTime).trim() : "",
      message: message ? String(message).trim().slice(0, 1000) : "",
      consentToContact: true,
      stage: "New"
    });

    const notification = await notifyAdminOfNewSubmission({
      type: "Advisor Application",
      referenceCode: doc.referenceCode,
      summaryLine: `${doc.fullName} (${doc.mobileNumber}) - ${doc.cityLocality}`
    });

    await RecruitmentApplication.updateOne(
      { _id: doc._id },
      { $set: { adminNotifiedAt: new Date() } }
    );

    return res.status(201).json({
      id: doc._id,
      referenceCode: doc.referenceCode,
      stage: doc.stage,
      notification
    });
  } catch (err) {
    console.error("POST /api/recruitment-applications failed:", err.message);
    return res.status(500).json({ error: "Unable to save advisor application." });
  }
});

router.get("/facility-ratings", async (_req, res) => {
  if (!isDbConnected()) {
    return res.status(200).json({ source: "defaults", ratings: [] });
  }
  try {
    const ratings = await FacilityRating.find({
      isApprovedForPublic: true,
      allowPublicDisplay: true
    })
      .sort({ createdAt: -1 })
      .limit(20)
      .select("reviewerName ratingStars facilityAspect feedbackText createdAt")
      .lean();

    return res.status(200).json({ source: "database", ratings });
  } catch (err) {
    console.error("GET /api/facility-ratings failed:", err.message);
    return res.status(500).json({ error: "Failed to load approved facility ratings." });
  }
});

router.post("/facility-ratings", async (req, res) => {
  const {
    reviewerName,
    ratingStars,
    facilityAspect,
    feedbackText,
    allowPublicDisplay,
    consentGiven
  } = req.body || {};

  const check = validateFacilityRating({
    reviewerName,
    ratingStars: Number(ratingStars),
    facilityAspect,
    consentGiven: consentGiven === true
  });

  if (!check.valid) {
    return res.status(400).json({ error: "Validation failed", details: check.errors });
  }

  if (!isDbConnected()) {
    return res.status(503).json({
      error:
        "Database is not connected yet. Configure MONGODB_URI in .env to save facility ratings."
    });
  }

  try {
    const doc = await FacilityRating.create({
      reviewerName: String(reviewerName).trim(),
      ratingStars: Number(ratingStars),
      facilityAspect,
      feedbackText: feedbackText ? String(feedbackText).trim().slice(0, 800) : "",
      allowPublicDisplay: allowPublicDisplay === true,
      consentGiven: true,
      isApprovedForPublic: false
    });

    return res.status(201).json({
      id: doc._id,
      status: "pending_moderation"
    });
  } catch (err) {
    console.error("POST /api/facility-ratings failed:", err.message);
    return res.status(500).json({ error: "Unable to save facility rating." });
  }
});

module.exports = router;