import { Link } from "react-router-dom";

const SERVICE_SECTIONS = [
  {
    id: "lic",
    categoryTag: "Life Insurance Assistance",
    title: "LIC Life-Insurance Assistance",
    experienceNote: "Practice active in Bokaro Steel City since 1992 (exact start date to be confirmed)",
    description:
      "General guidance to help families understand life-insurance concepts, policy servicing steps, nominee/contact updates, and routine paperwork with LIC.",
    boundary:
      "Independent service assistance only. Not LIC's official corporate website; policy features, eligibility, and underwriting depend strictly on official LIC terms."
  },
  {
    id: "health",
    categoryTag: "Health Insurance",
    title: "Health Insurance (HDFC ERGO & Niva Bupa)",
    experienceNote: "Provider capacity & brand-use permissions subject to confirmation",
    description:
      "Clear explanations of general health-insurance features, waiting periods, cashless/reimbursement concepts, and documentation checklists across health plans.",
    boundary:
      "Not an official insurer portal. Coverage, exclusions, sub-limits, and claim settlement depend on policy wording and insurer rules—never guaranteed."
  },
  {
    id: "motor",
    categoryTag: "Motor Insurance",
    title: "Motor Insurance (Tata AIG)",
    experienceNote: "Agency/intermediary relationship & brand permission subject to confirmation",
    description:
      "Assistance with understanding motor coverage types, renewal reminders, and general claim-process steps without overstating outcomes.",
    boundary:
      "Subject to official policy terms, vehicle/insurer rules, and inspection/claim assessment; no claim approval or payout is guaranteed."
  },
  {
    id: "mutual-funds",
    categoryTag: "Mutual-Fund-Related Services",
    title: "Mutual-Fund-Related Experience",
    experienceNote: "15+ years experience wording only • ARN/EUIN/NISM/AMC status to be verified",
    description:
      "General educational discussion of mutual fund concepts, long-term goal planning basics, and how mutual funds operate.",
    boundary:
      "Mutual fund investments are subject to market risks. No guaranteed or indicative returns are promised, and distributor/ARN/EUIN status is stated only where verified."
  }
];

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-7 sm:p-9 shadow-2xs space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
          Our Services
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#142B45]">
          Insurance &amp; Financial Service Assistance
        </h1>
        <p className="text-sm sm:text-base text-[#5C6875] leading-relaxed max-w-3xl">
          Every service area is presented clearly so you know what we assist with, how provider
          terms apply, and where to reach our Bokaro Steel City office for general enquiries or
          appointments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICE_SECTIONS.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="bg-white border border-[#E3E7E8] rounded-2xl p-6 sm:p-7 shadow-2xs flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F7F5EF] text-[#142B45] border border-[#B89555]/40">
                {service.categoryTag}
              </span>
              <h2 className="text-xl font-bold text-[#142B45]">{service.title}</h2>
              <p className="text-xs font-medium text-[#1F756F]">{service.experienceNote}</p>
              <p className="text-sm text-[#5C6875] leading-relaxed">{service.description}</p>
            </div>

            <div className="pt-4 border-t border-[#E3E7E8] space-y-3">
              <p className="text-xs text-[#5C6875] leading-relaxed">{service.boundary}</p>
              <div className="flex items-center justify-between">
                <Link
                  to="/contact"
                  className="text-xs font-semibold text-[#1F756F] hover:text-[#142B45] underline underline-offset-4"
                >
                  Ask About This Service →
                </Link>
                <a
                  href="tel:9931178910"
                  className="text-xs font-semibold text-[#142B45] hover:text-[#1F756F]"
                >
                  Call 9931178910
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}