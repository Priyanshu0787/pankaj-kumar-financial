const mongoose = require("mongoose");

const achievementItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    yearLabel: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: ["mdrt", "club_honor", "trophy_certificate", "other"],
      default: "trophy_certificate"
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    mediaUrl: {
      type: String,
      trim: true,
      default: ""
    },
    mediaPublicId: {
      type: String,
      trim: true,
      default: ""
    },
    mediaAlt: {
      type: String,
      trim: true,
      default: ""
    },
    verificationStatus: {
      type: String,
      enum: ["unverified_draft", "verified_approved"],
      default: "unverified_draft"
    },
    isPublished: {
      type: Boolean,
      default: false
    },
    sortOrder: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AchievementItem", achievementItemSchema);