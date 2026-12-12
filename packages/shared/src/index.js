const SERVICE_CATEGORIES = Object.freeze([
  "lic_life_insurance",
  "health_insurance",
  "motor_insurance",
  "mutual_funds",
  "advisor_recruitment",
  "other"
]);

const VERIFICATION_STATUSES = Object.freeze([
  "unverified_draft",
  "verified_approved"
]);

const RECRUITMENT_STAGES = Object.freeze([
  "New",
  "Contacted",
  "Interested",
  "Meeting scheduled",
  "In process",
  "Onboarded",
  "Not proceeding"
]);

const ENQUIRY_STATUSES = Object.freeze([
  "New",
  "Contacted",
  "In process",
  "Closed"
]);

const APPOINTMENT_STATUSES = Object.freeze([
  "Pending",
  "Confirmed",
  "Completed",
  "Cancelled"
]);

const FACILITY_ASPECTS = Object.freeze([
  "policy_guidance",
  "claim_support",
  "office_assistance"
]);

const THEME_PALETTE = Object.freeze({
  primaryNavy: "#142B45",
  teal: "#1F756F",
  warmIvory: "#F7F5EF",
  mutedGold: "#B89555",
  slate: "#5C6875",
  white: "#FFFFFF",
  border: "#E3E7E8"
});

const BUSINESS_DEFAULTS = Object.freeze({
  businessName: "Pankaj Kumar Financial Services",
  advisorName: "Pankaj Kumar",
  licSinceYear: 1992,
  mdrtYearsSpan: "2001-2020",
  mdrtConsecutiveYears: 20,
  phone: "9931178910",
  email: "pankajlicbokaro@gmail.com",
  addressLine: "Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand",
  officeHours: "Mon-Sat, 10 AM-6 PM; Sunday closed"
});

module.exports = {
  SERVICE_CATEGORIES,
  VERIFICATION_STATUSES,
  RECRUITMENT_STAGES,
  ENQUIRY_STATUSES,
  APPOINTMENT_STATUSES,
  FACILITY_ASPECTS,
  THEME_PALETTE,
  BUSINESS_DEFAULTS
};
