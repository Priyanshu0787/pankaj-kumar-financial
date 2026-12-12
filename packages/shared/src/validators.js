const { SERVICE_CATEGORIES, FACILITY_ASPECTS } = require("./index");

function isNonEmptyString(val) {
  return typeof val === "string" && val.trim().length > 0;
}

function isValidIndianMobile(phone) {
  if (typeof phone !== "string") return false;
  const digits = phone.replace(/[\s\-+]/g, "");
  return /^(?:91)?[6-9]\d{9}$/.test(digits);
}

function validateRecruitmentApplication(input = {}) {
  const errors = [];

  if (!isNonEmptyString(input.fullName) || input.fullName.trim().length < 2) {
    errors.push("Full name is required (at least 2 characters).");
  }
  if (!isValidIndianMobile(input.mobileNumber)) {
    errors.push("Valid 10-digit mobile number is required.");
  }
  if (!isNonEmptyString(input.cityLocality)) {
    errors.push("City or locality is required.");
  }
  if (input.consentToContact !== true) {
    errors.push("Consent to be contacted about the advisor opportunity is required.");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

function validateEnquiry(input = {}) {
  const errors = [];

  if (!isNonEmptyString(input.name) || input.name.trim().length < 2) {
    errors.push("Name is required.");
  }
  if (!isValidIndianMobile(input.phone)) {
    errors.push("Valid mobile number is required.");
  }
  if (!SERVICE_CATEGORIES.includes(input.serviceCategory)) {
    errors.push("Valid service category is required.");
  }
  if (input.consent !== true) {
    errors.push("Consent is required to submit an enquiry.");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

function validateFacilityRating(input = {}) {
  const errors = [];

  if (!isNonEmptyString(input.reviewerName)) {
    errors.push("Reviewer name is required.");
  }
  const stars = Number(input.ratingStars);
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    errors.push("Rating must be an integer between 1 and 5.");
  }
  if (!FACILITY_ASPECTS.includes(input.facilityAspect)) {
    errors.push("Valid facility category is required.");
  }
  if (input.consentGiven !== true) {
    errors.push("Consent is required to submit feedback.");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

module.exports = {
  isNonEmptyString,
  isValidIndianMobile,
  validateRecruitmentApplication,
  validateEnquiry,
  validateFacilityRating
};
