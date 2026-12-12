const mongoose = require("mongoose");

const serviceItemSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: ["lic_life_insurance", "health_insurance", "motor_insurance", "mutual_funds", "other"]
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    summary: {
      type: String,
      required: true,
      trim: true
    },
    details: {
      type: String,
      required: true,
      trim: true
    },
    providerNote: {
      type: String,
      trim: true,
      default: "Provider permissions and official policy terms apply."
    },
    verificationStatus: {
      type: String,
      enum: ["unverified_draft", "verified_approved"],
      default: "unverified_draft"
    },
    isPublished: {
      type: Boolean,
      default: true
    },
    sortOrder: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ServiceItem", serviceItemSchema);