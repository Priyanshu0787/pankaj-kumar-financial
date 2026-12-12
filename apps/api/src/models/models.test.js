const test = require("node:test");
const assert = require("node:assert/strict");
const { connectDatabase } = require("../db/connect");
const BusinessProfile = require("./BusinessProfile");
const ServiceItem = require("./ServiceItem");
const AchievementItem = require("./AchievementItem");
const FaqItem = require("./FaqItem");

test("connectDatabase throws clear error when MONGODB_URI is missing", async () => {
  await assert.rejects(() => connectDatabase(""), /MONGODB_URI is not configured/);
});

test("core models apply expected defaults and validation", () => {
  const profile = new BusinessProfile({});
  assert.equal(profile.businessName, "Pankaj Kumar Financial Services");
  assert.equal(profile.phone, "9931178910");
  assert.equal(profile.verificationStatus, "unverified_draft");

  const service = new ServiceItem({
    slug: "lic-assistance",
    category: "lic_life_insurance",
    title: "LIC Life-Insurance Assistance",
    summary: "General assistance",
    details: "Full service details"
  });
  assert.equal(service.isPublished, true);

  const achievement = new AchievementItem({
    title: "20x MDRT Milestone",
    yearLabel: "2001-2020",
    description: "Pending verification"
  });
  assert.equal(achievement.isPublished, false);
  assert.equal(achievement.verificationStatus, "unverified_draft");

  const faq = new FaqItem({
    question: "What are office hours?",
    answer: "Mon-Sat, 10 AM-6 PM."
  });
  assert.equal(faq.isPublished, true);
});