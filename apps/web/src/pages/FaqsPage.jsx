import { useState } from "react";
import { Link } from "react-router-dom";

const FAQ_ITEMS = [
  {
    id: "office-info",
    category: "Office & Hours",
    question: "Where is the office located and when is it open?",
    answer:
      "The office is located at Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand. Regular hours are Monday to Saturday, 10 AM to 6 PM (Sunday closed). You can call 9931178910 or email pankajlicbokaro@gmail.com."
  },
  {
    id: "official-portal",
    category: "Provider Boundaries",
    question: "Is this the official website of LIC, HDFC ERGO, Niva Bupa, Tata AIG, or a mutual fund AMC?",
    answer:
      "No. This is the independent website of Pankaj Kumar Financial Services for general information, service assistance, and appointment/enquiry requests. Official policy terms, underwriting, servicing rules, and disclosures belong to the respective providers."
  },
  {
    id: "booking-vs-request",
    category: "Appointments",
    question: "Does submitting an appointment form automatically confirm a time slot?",
    answer:
      "No. Submitting the form registers a consultation or callback request. A slot is only confirmed once reviewed and accepted by the office."
  },
  {
    id: "documents-privacy",
    category: "Privacy & Safety",
    question: "Should I upload or type Aadhaar, PAN, bank details, OTPs, passwords, or policy documents?",
    answer:
      "No. Please never enter or send Aadhaar numbers, PAN numbers, bank account/card/UPI details, OTPs, passwords, or customer policy documents through website forms or the corner assistant."
  },
  {
    id: "returns-claims",
    category: "Disclaimers",
    question: "Are insurance claims, investment returns, or advisor onboarding guaranteed?",
    answer:
      "No. Insurance coverage and claims depend on policy terms, underwriting, and insurer rules; mutual-fund-related topics are subject to market risks with no guaranteed returns; and advisor recruitment never guarantees income, appointment, or agency approval."
  }
];

export default function FaqsPage() {
  const [openId, setOpenId] = useState("office-info");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-7 sm:p-9 shadow-2xs space-y-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
          Frequently Asked Questions
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#142B45]">
          General Questions &amp; Service Boundaries
        </h1>
        <p className="text-sm sm:text-base text-[#5C6875] leading-relaxed">
          Clear answers on office timings in Bokaro Steel City, appointment requests, privacy
          safety, and how our assistance works. For personalized questions, please contact the
          office directly.
        </p>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="bg-white border border-[#E3E7E8] rounded-2xl overflow-hidden shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F7F5EF]/60 transition-colors"
              >
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#1F756F]">
                    {item.category}
                  </span>
                  <span className="mt-0.5 block text-sm sm:text-base font-bold text-[#142B45]">
                    {item.question}
                  </span>
                </div>
                <span className="shrink-0 text-sm font-bold text-[#142B45] px-2.5 py-1 rounded-lg bg-[#F7F5EF]">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pt-2 border-t border-[#E3E7E8] text-xs sm:text-sm text-[#5C6875] leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-[#142B45] text-white rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-white/85">
          Still have a general question or want to request an appointment in Sector 4, Bokaro?
        </p>
        <Link
          to="/contact"
          className="px-4 py-2.5 rounded-lg bg-[#1F756F] text-white text-xs font-semibold hover:bg-[#B89555] hover:text-[#142B45] transition-colors"
        >
          Go to Contact Page
        </Link>
      </div>
    </div>
  );
}