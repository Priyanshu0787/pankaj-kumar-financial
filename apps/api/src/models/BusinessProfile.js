const mongoose = require("mongoose");

const businessProfileSchema = new mongoose.Schema(
  {
    businessName: {
      type: String,
      required: true,
      trim: true,
      default: "Pankaj Kumar Financial Services"
    },
    advisorName: {
      type: String,
      required: true,
      trim: true,
      default: "Pankaj Kumar"
    },
    city: {
      type: String,
      required: true,
      trim: true,
      default: "Bokaro Steel City"
    },
    state: {
      type: String,
      required: true,
      trim: true,
      default: "Jharkhand"
    },
    addressLine: {
      type: String,
      required: true,
      trim: true,
      default: "Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand"
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      default: "9931178910"
    },
    email: {
      type: String,
      required: true,
      trim: true,
      default: "pankajlicbokaro@gmail.com"
    },
    officeHours: {
      type: String,
      required: true,
      trim: true,
      default: "Mon-Sat, 10 AM-6 PM; Sunday closed"
    },
    licSinceYear: {
      type: Number,
      default: 1992
    },
    mdrtYearsSpan: {
      type: String,
      trim: true,
      default: "2001-2020"
    },
    mdrtConsecutiveYears: {
      type: Number,
      default: 20
    },
    verificationStatus: {
      type: String,
      enum: ["unverified_draft", "verified_approved"],
      default: "unverified_draft"
    },
    disclaimerText: {
      type: String,
      trim: true,
      default:
        "Independent service assistance website. Not the official portal of LIC, HDFC ERGO, Niva Bupa, Tata AIG, or any mutual fund AMC."
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("BusinessProfile", businessProfileSchema);