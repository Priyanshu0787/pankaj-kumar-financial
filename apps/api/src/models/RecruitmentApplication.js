const mongoose = require("mongoose");

const recruitmentApplicationSchema = new mongoose.Schema(
  {
    referenceCode: { type: String, required: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    cityLocality: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: "" },
    qualification: { type: String, trim: true, default: "" },
    occupation: { type: String, trim: true, default: "" },
    preferredContactTime: { type: String, trim: true, default: "" },
    message: { type: String, trim: true, maxlength: 1000, default: "" },
    consentToContact: { type: Boolean, required: true, default: false },
    stage: {
      type: String,
      enum: [
        "New",
        "Contacted",
        "Interested",
        "Meeting scheduled",
        "In process",
        "Onboarded",
        "Not proceeding"
      ],
      default: "New"
    },
    scheduledDate: { type: String, trim: true, default: "" },
    scheduledSlot: { type: String, trim: true, default: "" },
    followUpDate: { type: String, trim: true, default: "" },
    privateNotes: { type: String, trim: true, maxlength: 2000, default: "" },
    adminNotifiedAt: { type: Date, default: null },
    userMeetingNotifiedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

module.exports = mongoose.model("RecruitmentApplication", recruitmentApplicationSchema);