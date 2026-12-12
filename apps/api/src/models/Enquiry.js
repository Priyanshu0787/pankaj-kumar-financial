const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    referenceCode: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: "" },
    serviceCategory: {
      type: String,
      required: true,
      enum: ["lic_life_insurance", "health_insurance", "motor_insurance", "mutual_funds", "other"]
    },
    notes: { type: String, trim: true, maxlength: 1000, default: "" },
    consent: { type: Boolean, required: true, default: false },
    status: {
      type: String,
      enum: ["New", "Contacted", "In process", "Closed"],
      default: "New"
    },
    adminNotes: { type: String, trim: true, maxlength: 2000, default: "" },
    followUpDate: { type: String, trim: true, default: "" },
    adminNotifiedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);