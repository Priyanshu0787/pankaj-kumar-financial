const mongoose = require("mongoose");

const facilityRatingSchema = new mongoose.Schema(
  {
    reviewerName: { type: String, required: true, trim: true },
    ratingStars: { type: Number, required: true, min: 1, max: 5 },
    facilityAspect: {
      type: String,
      required: true,
      enum: ["policy_guidance", "claim_support", "office_assistance"]
    },
    feedbackText: { type: String, trim: true, maxlength: 800, default: "" },
    allowPublicDisplay: { type: Boolean, default: false },
    consentGiven: { type: Boolean, required: true, default: false },
    isApprovedForPublic: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FacilityRating", facilityRatingSchema);