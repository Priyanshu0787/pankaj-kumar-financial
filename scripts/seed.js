require("dotenv").config({ path: ".env" });
const mongoose = require("mongoose");
const { connectDatabase } = require("../apps/api/src/db/connect");
const BusinessProfile = require("../apps/api/src/models/BusinessProfile");
const ServiceItem = require("../apps/api/src/models/ServiceItem");
const FaqItem = require("../apps/api/src/models/FaqItem");

async function seed() {
  await connectDatabase(process.env.MONGODB_URI, process.env.MONGODB_DB_NAME);

  const existingProfile = await BusinessProfile.findOne();
  if (!existingProfile) {
    await BusinessProfile.create({
      businessName: "Pankaj Kumar Financial Services",
      advisorName: "Pankaj Kumar",
      city: "Bokaro Steel City",
      state: "Jharkhand",
      addressLine: "Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand",
      phone: "9931178910",
      email: "pankajlicbokaro@gmail.com",
      officeHours: "Mon-Sat, 10 AM-6 PM; Sunday closed",
      licSinceYear: 1992,
      mdrtYearsSpan: "2001-2020",
      mdrtConsecutiveYears: 20,
      verificationStatus: "unverified_draft"
    });
  }

  const defaultServices = [
    {
      slug: "lic-life-insurance-assistance",
      category: "lic_life_insurance",
      title: "LIC Life-Insurance Assistance",
      summary: "General life-insurance information and servicing assistance in Bokaro Steel City.",
      details:
        "Guidance on policy concepts, servicing steps, and routine paperwork subject to official LIC terms.",
      providerNote: "Not LIC's official corporate website; official policy terms apply.",
      verificationStatus: "unverified_draft",
      isPublished: true,
      sortOrder: 1
    },
    {
      slug: "health-insurance-assistance",
      category: "health_insurance",
      title: "Health Insurance (HDFC ERGO & Niva Bupa)",
      summary: "General overview and assistance for health insurance enquiries.",
      details:
        "Explains general health-insurance features and documentation steps subject to insurer terms and verification.",
      providerNote: "Provider capacity and brand permissions subject to confirmation.",
      verificationStatus: "unverified_draft",
      isPublished: true,
      sortOrder: 2
    },
    {
      slug: "motor-insurance-assistance",
      category: "motor_insurance",
      title: "Motor Insurance (Tata AIG)",
      summary: "General assistance with motor policy renewals and coverage basics.",
      details:
        "Helps clarify standard motor insurance terms and renewal reminders without guaranteeing claims.",
      providerNote: "Agency/intermediary relationship and brand permission subject to confirmation.",
      verificationStatus: "unverified_draft",
      isPublished: true,
      sortOrder: 3
    },
    {
      slug: "mutual-fund-experience",
      category: "mutual_funds",
      title: "Mutual-Fund-Related Experience",
      summary: "15+ years mutual-fund-related experience discussed in general terms.",
      details:
        "General educational discussion only; mutual fund investments are subject to market risks with no guaranteed returns.",
      providerNote: "ARN/EUIN/NISM/AMC details subject to verification; no return guarantees.",
      verificationStatus: "unverified_draft",
      isPublished: true,
      sortOrder: 4
    }
  ];

  for (const svc of defaultServices) {
    await ServiceItem.updateOne({ slug: svc.slug }, { $setOnInsert: svc }, { upsert: true });
  }

  const faqCount = await FaqItem.countDocuments();
  if (faqCount === 0) {
    await FaqItem.insertMany([
      {
        question: "Where is the office located and what are the hours?",
        answer:
          "Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand. Open Mon-Sat, 10 AM-6 PM (Sunday closed). Call 9931178910 or email pankajlicbokaro@gmail.com.",
        category: "Office & Hours",
        isPublished: true,
        sortOrder: 1
      },
      {
        question: "Are appointments confirmed automatically when submitted?",
        answer:
          "No. Form submissions create a request; confirmation happens only after office review and acceptance.",
        category: "Appointments",
        isPublished: true,
        sortOrder: 2
      }
    ]);
  }

  console.log("Seed completed successfully.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});