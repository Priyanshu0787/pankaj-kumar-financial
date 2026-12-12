const test = require("node:test");
const assert = require("node:assert/strict");
const Enquiry = require("./Enquiry");
const Appointment = require("./Appointment");
const RecruitmentApplication = require("./RecruitmentApplication");
const FacilityRating = require("./FacilityRating");
const AuditLog = require("./AuditLog");

test("workflow models initialize with safe defaults and enums", () => {
  const enquiry = new Enquiry({
    referenceCode: "REQ-1001",
    name: "Suresh Prasad",
    phone: "9876543210",
    serviceCategory: "lic_life_insurance",
    consent: true
  });
  assert.equal(enquiry.status, "New");

  const appointment = new Appointment({
    referenceCode: "APT-1002",
    name: "Meera Devi",
    phone: "9876543211",
    serviceCategory: "health_insurance",
    preferredDate: "2026-12-16",
    preferredSlot: "10:30 AM - 12:00 PM",
    consent: true
  });
  assert.equal(appointment.status, "Pending");

  const candidate = new RecruitmentApplication({
    referenceCode: "ADV-1003",
    fullName: "Amit Kumar",
    mobileNumber: "9876543212",
    cityLocality: "Sector 4, Bokaro Steel City",
    consentToContact: true
  });
  assert.equal(candidate.stage, "New");

  const rating = new FacilityRating({
    reviewerName: "Rameshwar Sao",
    ratingStars: 5,
    facilityAspect: "office_assistance",
    consentGiven: true
  });
  assert.equal(rating.allowPublicDisplay, false);
  assert.equal(rating.isApprovedForPublic, false);

  const log = new AuditLog({
    actorEmail: "pankajlicbokaro@gmail.com",
    action: "APPOINTMENT_CONFIRMED",
    targetType: "Appointment",
    targetId: "APT-1002",
    summary: "Confirmed slot and queued user confirmation email and SMS"
  });
  assert.equal(log.action, "APPOINTMENT_CONFIRMED");
});