import { Link } from "react-router-dom";
import CredentialCrest from "../components/CredentialCrest.jsx";
import FacilityRatingWidget from "../components/FacilityRatingWidget.jsx";

const SERVICE_PREVIEWS = [
  {
    title: "LIC Life-Insurance Assistance",
    summary:
      "Guidance on understanding life-insurance policy options, servicing support, and documentation in Bokaro Steel City since 1992."
  },
  {
    title: "Health Insurance (HDFC ERGO & Niva Bupa)",
    summary:
      "General comparison and application assistance across health insurance plans, subject to insurer terms and verification."
  },
  {
    title: "Motor Insurance (Tata AIG)",
    summary:
      "Support for motor policy renewals and coverage information with transparent terms and no claim guarantees."
  },
  {
    title: "Mutual-Fund-Related Experience",
    summary:
      "15+ years of mutual-fund-related experience discussed in general terms—subject to market risks, with no guaranteed returns."
  }
];

export default function HomePage() {
  const whatsappText = encodeURIComponent(
    "Hello Pankaj Kumar Financial Services, I would like general information regarding your services in Bokaro Steel City."
  );
  const whatsappUrl = `https://wa.me/919931178910?text=${whatsappText}`;

  return (
    <div className="space-y-12 pb-14">
      <section className="bg-white border-b border-[#E3E7E8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full bg-[#F7F5EF] text-[#142B45] border border-[#B89555]/50">
              <span className="h-2 w-2 rounded-full bg-[#1F756F]" aria-hidden="true" />
              Bokaro Steel City, Jharkhand
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142B45] leading-tight">
              Experienced Insurance &amp; Financial Guidance Built on Trust
            </h1>

            <p className="text-sm sm:text-base text-[#5C6875] leading-relaxed max-w-2xl">
              Led by <strong className="text-[#142B45]">Pankaj Kumar</strong>, serving families and
              individuals in Bokaro Steel City with LIC experience since 1992, multi-insurer health
              and motor assistance, and a dedicated path for aspiring advisors.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="tel:9931178910"
                className="px-5 py-3 rounded-lg bg-[#142B45] text-white text-sm font-semibold hover:bg-[#1F756F] transition-colors"
              >
                Call 9931178910
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-lg bg-[#1F756F] text-white text-sm font-semibold hover:bg-[#142B45] transition-colors"
              >
                WhatsApp Enquiry
              </a>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-lg bg-[#F7F5EF] text-[#142B45] border border-[#142B45]/25 text-sm font-semibold hover:border-[#142B45] transition-colors"
              >
                Request Consultation
              </Link>
            </div>

            <p className="text-xs text-[#5C6875]">
              Office: Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City • Mon–Sat, 10 AM–6 PM
              (Sunday closed)
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <CredentialCrest />
            <div className="rounded-2xl bg-[#F7F5EF] border border-[#E3E7E8] p-4 text-xs text-[#5C6875]">
              <strong className="text-[#142B45]">Independent Advisory Notice:</strong> This is the
              personal practice website of Pankaj Kumar—not the official corporate website of LIC,
              HDFC ERGO, Niva Bupa, Tata AIG, or any mutual fund AMC.
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-services-heading" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
              What We Assist With
            </span>
            <h2 id="home-services-heading" className="mt-1 text-2xl sm:text-3xl font-bold text-[#142B45]">
              Core Service Areas
            </h2>
          </div>
          <Link
            to="/services"
            className="text-sm font-semibold text-[#1F756F] hover:text-[#142B45] underline underline-offset-4"
          >
            View All Services →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICE_PREVIEWS.map((service) => (
            <article
              key={service.title}
              className="bg-white border border-[#E3E7E8] rounded-2xl p-6 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-[#142B45]">{service.title}</h3>
                <p className="mt-2 text-sm text-[#5C6875] leading-relaxed">{service.summary}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E3E7E8] flex items-center justify-between text-xs">
                <span className="text-[#5C6875]">Terms &amp; eligibility apply</span>
                <Link to="/services" className="font-semibold text-[#1F756F] hover:underline">
                  Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="home-recruitment-heading" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-[#142B45] text-white rounded-2xl p-7 sm:p-9 border border-[#B89555]/40 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B89555]">
              Advisor Recruitment
            </span>
            <h2 id="home-recruitment-heading" className="text-2xl sm:text-3xl font-bold text-white">
              Interested in Building a Career as an Insurance Advisor?
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Learn about the advisor opportunity in Bokaro Steel City, the general onboarding
              process, and submit an initial interest application. Income, appointment, or agency
              approval is never guaranteed.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              to="/become-an-advisor"
              className="inline-block px-5 py-3 rounded-lg bg-[#B89555] text-[#142B45] text-sm font-bold hover:bg-white transition-colors"
            >
              Explore Advisor Role
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <FacilityRatingWidget />
      </section>
    </div>
  );
}