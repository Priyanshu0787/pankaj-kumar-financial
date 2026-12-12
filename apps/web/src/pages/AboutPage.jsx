import { Link } from "react-router-dom";
import CredentialCrest from "../components/CredentialCrest.jsx";

const MILESTONES = [
  {
    period: "Since 1992",
    title: "LIC & Client Service Journey",
    description:
      "Long-standing practice assisting clients in Bokaro Steel City with life insurance awareness and policy service support (exact start date to be confirmed during verification)."
  },
  {
    period: "2001–2020",
    title: "20x MDRT Milestone (Pending Certificate Verification)",
    description:
      "MDRT member for 20 consecutive years (2001–2020) is noted for verification against annual certificates before final public sign-off."
  },
  {
    period: "Recognitions",
    title: "Chief Life Insurance Advisor & Chairman's Club",
    description:
      "Official designations and awarding body wording are subject to confirmation and publication approval."
  },
  {
    period: "15+ Years",
    title: "Mutual-Fund-Related Experience",
    description:
      "Experience wording only; ARN/EUIN, NISM certification, and AMC empanelment details are subject to verification and never imply guaranteed returns."
  }
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-7 sm:p-9 shadow-2xs space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
          About Pankaj Kumar
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#142B45]">
          Decades of Local Service in Bokaro Steel City
        </h1>
        <p className="text-sm sm:text-base text-[#5C6875] leading-relaxed max-w-3xl">
          Pankaj Kumar Financial Services operates from Plot No. KD-15, City Centre, Sector 4,
          Bokaro Steel City, Jharkhand. Our focus is clear communication, helping clients understand
          policy terms and service steps, and mentoring prospective advisor applicants with
          realistic expectations.
        </p>
      </div>

      <CredentialCrest />

      <section aria-labelledby="about-timeline-heading" className="space-y-4">
        <h2 id="about-timeline-heading" className="text-2xl font-bold text-[#142B45]">
          Experience &amp; Credential Timeline
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MILESTONES.map((item) => (
            <article
              key={item.title}
              className="bg-white border border-[#E3E7E8] rounded-2xl p-6 shadow-2xs"
            >
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F5EF] text-[#142B45] border border-[#B89555]/40">
                {item.period}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#142B45]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#5C6875] leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="bg-[#F7F5EF] border border-[#E3E7E8] rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#5C6875]">
          Want to see achievement gallery items or speak with the office?
        </p>
        <div className="flex gap-3">
          <Link
            to="/achievements"
            className="px-4 py-2 rounded-lg border border-[#142B45] text-xs font-semibold text-[#142B45] hover:bg-[#142B45] hover:text-white transition-colors"
          >
            Achievements Gallery
          </Link>
          <Link
            to="/contact"
            className="px-4 py-2 rounded-lg bg-[#1F756F] text-xs font-semibold text-white hover:bg-[#142B45] transition-colors"
          >
            Contact Office
          </Link>
        </div>
      </div>
    </div>
  );
}