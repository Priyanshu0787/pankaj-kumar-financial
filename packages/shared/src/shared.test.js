const test = require("node:test");
const assert = require("node:assert/strict");
const {
  RECRUITMENT_STAGES,
  THEME_PALETTE,
  BUSINESS_DEFAULTS
} = require("./index");
const {
  validateRecruitmentApplication,
  validateEnquiry,
  validateFacilityRating
} = require("./validators");

test("shared constants match expected palette and 7 recruitment stages", () => {
  assert.equal(RECRUITMENT_STAGES.length, 7);
  assert.equal(THEME_PALETTE.primaryNavy, "#142B45");
  assert.equal(BUSINESS_DEFAULTS.phone, "9931178910");
});

test("validateRecruitmentApplication checks required fields and consent", () => {
  const bad = validateRecruitmentApplication({ fullName: "A", mobileNumber: "123" });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.length >= 3);

  const good = validateRecruitmentApplication({
    fullName: "Rahul Kumar",
    mobileNumber: "9876543210",
    cityLocality: "Sector 4, Bokaro",
    consentToContact: true
  });
  assert.equal(good.valid, true);
  assert.equal(good.errors.length, 0);
});

test("validateEnquiry and validateFacilityRating enforce rules", () => {
  const badEnquiry = validateEnquiry({ name: "", phone: "invalid", serviceCategory: "nope" });
  assert.equal(badEnquiry.valid, false);

  const goodRating = validateFacilityRating({
    reviewerName: "Ananya Verma",
    ratingStars: 5,
    facilityAspect: "policy_guidance",
    consentGiven: true
  });
  assert.equal(goodRating.valid, true);
});
