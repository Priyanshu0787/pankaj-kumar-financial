const KNOWLEDGE_CITATIONS = [
  {
    id: "office-info",
    sourceTitle: "Bokaro Office & Hours",
    route: "/contact",
    keywords: ["address", "office", "hours", "timing", "bokaro", "sector 4", "phone", "email", "9931178910", "pankajlicbokaro"],
    text: "Pankaj Kumar Financial Services is located at Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand. Regular office hours are Mon-Sat, 10 AM-6 PM (Sunday closed). Phone: 9931178910, Email: pankajlicbokaro@gmail.com."
  },
  {
    id: "boundaries-disclaimers",
    sourceTitle: "Service Boundaries & Disclaimers",
    route: "/privacy-and-disclosures",
    keywords: ["official", "lic", "hdfc ergo", "niva bupa", "tata aig", "mutual fund", "risk", "guarantee", "claim", "appointment", "request"],
    text: "This is an independent website, not the official corporate portal of LIC, HDFC ERGO, Niva Bupa, Tata AIG, or any mutual fund AMC. Appointments are requests until accepted by the office; insurance claims and mutual fund market outcomes are never guaranteed."
  },
  {
    id: "privacy-safety",
    sourceTitle: "Privacy & Sensitive Data Rule",
    route: "/privacy-and-disclosures",
    keywords: ["aadhaar", "pan", "otp", "password", "bank", "document", "policy number", "privacy", "data"],
    text: "Never enter or share Aadhaar numbers, PAN numbers, bank account details, OTPs, passwords, or customer policy documents through the website or assistant."
  },
  {
    id: "advisor-recruitment",
    sourceTitle: "Become an Advisor Overview",
    route: "/become-an-advisor",
    keywords: ["advisor", "agent", "recruitment", "join", "career", "onboarding", "income"],
    text: "Advisor recruitment information is for general awareness only. Submitting an interest form does not guarantee income, appointment, licensing approval, or agency onboarding."
  }
];

function isRagEnabled() {
  return String(process.env.RAG_ENABLED || "").trim().toLowerCase() === "true";
}

function answerFromApprovedKnowledge(question) {
  const q = String(question || "").toLowerCase();
  const scored = KNOWLEDGE_CITATIONS.map((item) => {
    const score = item.keywords.reduce((acc, kw) => (q.includes(kw) ? acc + 1 : acc), 0);
    return { item, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const selected =
    scored.length > 0
      ? scored.slice(0, 2).map((s) => s.item)
      : [KNOWLEDGE_CITATIONS[0], KNOWLEDGE_CITATIONS[1]];

  return {
    enabled: true,
    answer: selected.map((s) => s.text).join(" "),
    citations: selected.map((s) => ({
      id: s.id,
      sourceTitle: s.sourceTitle,
      route: s.route
    })),
    disclaimer:
      "General informational summary only; not personalized financial/insurance advice. Do not share PAN, Aadhaar, bank details, OTPs, passwords, or policy documents."
  };
}

module.exports = {
  isRagEnabled,
  answerFromApprovedKnowledge
};