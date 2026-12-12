const DISCLOSURE_BLOCKS = [
  {
    title: "1. Independent Practice & Non-Official Portal Notice",
    body: "This website represents Pankaj Kumar Financial Services in Bokaro Steel City, Jharkhand. It is not the official corporate website or portal of Life Insurance Corporation of India (LIC), HDFC ERGO, Niva Bupa, Tata AIG, or any mutual fund Asset Management Company (AMC). Any provider names mentioned are for general service context and remain subject to verification of current relationships and brand permissions."
  },
  {
    title: "2. What We Do Not Collect or Store on Public Forms",
    body: "Public enquiry, appointment request, advisor interest, and facility feedback forms are designed to collect only minimal contact and preference fields with explicit consent. Please never submit Aadhaar numbers, PAN numbers, bank account/card/UPI details, OTPs, passwords, or customer policy documents through the website or assistant."
  },
  {
    title: "3. Insurance, Mutual Funds & Claim / Return Disclaimers",
    body: "Insurance products and services are subject to official policy terms, eligibility, underwriting, exclusions, and provider rules; claim approval or payout amounts are never guaranteed. Mutual-fund-related topics are for general informational discussion only and are subject to market risks; past performance or experience does not guarantee future returns."
  },
  {
    title: "4. Advisor Recruitment — No Guaranteed Income or Onboarding",
    body: "Information on the Become an Advisor page is for general awareness and candidate interest registration. Submitting an interest form does not guarantee income, earnings, appointment, licensing approval, or agency onboarding."
  },
  {
    title: "5. Consent, Retention & Contact for Privacy Requests",
    body: "Information submitted with consent is used to respond to enquiries, review appointment requests or advisor applications, moderate approved feedback, and maintain security/audit records. To request updates or removal of your contact submission, reach out to Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand, call 9931178910, or email pankajlicbokaro@gmail.com (Mon–Sat, 10 AM–6 PM)."
  }
];

export default function PrivacyDisclosuresPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-7 sm:p-9 shadow-2xs space-y-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
          Privacy &amp; Disclosures
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#142B45]">
          Privacy Notice, Service Boundaries &amp; Disclosures
        </h1>
        <p className="text-sm sm:text-base text-[#5C6875] leading-relaxed">
          Please read these notices carefully before submitting enquiries, appointment requests,
          advisor applications, or facility feedback.
        </p>
      </div>

      <div className="space-y-5">
        {DISCLOSURE_BLOCKS.map((block) => (
          <section
            key={block.title}
            className="bg-white border border-[#E3E7E8] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-2"
          >
            <h2 className="text-lg sm:text-xl font-bold text-[#142B45]">{block.title}</h2>
            <p className="text-xs sm:text-sm text-[#5C6875] leading-relaxed">{block.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}