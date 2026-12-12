const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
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
    preferredDate: { type: String, required: true, trim: true },
    preferredSlot: { type: String, required: true, trim: true },
    confirmedDate: { type: String, trim: true, default: "" },
    confirmedSlot: { type: String, trim: true, default: "" },
    notes: { type: String, trim: true, maxlength: 1000, default: "" },
    consent: { type: Boolean, required: true, default: false },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending"
    },
    adminNotes: { type: String, trim: true, maxlength: 2000, default: "" },
    adminNotifiedAt: { type: Date, default: null },
    userConfirmedNotifiedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);