const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    actorEmail: { type: String, required: true, trim: true },
    action: { type: String, required: true, trim: true },
    targetType: { type: String, required: true, trim: true },
    targetId: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);