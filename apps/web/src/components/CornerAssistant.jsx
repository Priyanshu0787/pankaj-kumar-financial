import { useState } from "react";
import { Link } from "react-router-dom";

const QUICK_TOPICS = [
  {
    id: "hours",
    question: "Office hours & address?",
    answer:
      "Office: Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand. Hours: Mon–Sat, 10 AM–6 PM (Sunday closed). Phone: 9931178910 | Email: pankajlicbokaro@gmail.com.",
    source: "Business Profile & Contact Info (Last reviewed: Dec 2026)"
  },
  {
    id: "services",
    question: "What services are covered?",
    answer:
      "General service assistance across LIC life insurance, health insurance (HDFC ERGO, Niva Bupa), motor insurance (Tata AIG), and mutual-fund-related experience. This assistant cannot give personalized tax, medical, return, or investment recommendations.",
    source: "Services & Compliance Boundaries (Last reviewed: Dec 2026)"
  },
  {
    id: "advisor",
    question: "How does advisor recruitment work?",
    answer:
      "Prospective candidates can submit basic contact details and consent on the Become an Advisor page. No income, onboarding, or agency approval is guaranteed.",
    source: "Advisor Recruitment Overview (Last reviewed: Dec 2026)"
  }
];

export default function CornerAssistant() {
  const [open, setOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [customPrompt, setCustomPrompt] = useState("");
  const [customReply, setCustomReply] = useState(null);

  function handleAsk(e) {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    setCustomReply({
      text: "For personalized policy, tax, medical, or investment decisions—or to request a callback—please connect directly with the office by phone (9931178910), email (pankajlicbokaro@gmail.com), or via the Contact page.",
      source: "Abstention & Human Escalation Policy (Last reviewed: Dec 2026)"
    });
    setCustomPrompt("");
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {!open && showBubble && (
        <div className="max-w-[250px] bg-white border border-[#E3E7E8] rounded-2xl rounded-br-xs shadow-lg p-3 text-xs text-[#142B45] relative">
          <button
            type="button"
            onClick={() => setShowBubble(false)}
            aria-label="Dismiss greeting bubble"
            className="float-right ml-2 text-[#5C6875] hover:text-[#142B45] font-bold"
          >
            ×
          </button>
          <p className="font-semibold text-[#142B45]">Need help with timings or info?</p>
          <p className="mt-0.5 text-[#5C6875]">
            Tap the assistant for quick office &amp; service info or human contact.
          </p>
        </div>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Financial services help assistant"
          className="w-[calc(100vw-2rem)] sm:w-96 bg-white border border-[#E3E7E8] rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="bg-[#142B45] text-white px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-white">Office Info Assistant</p>
              <p className="text-[11px] text-[#B89555]">
                Approved info only • No personalized advice
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="text-white/80 hover:text-white text-sm font-semibold px-2 py-1 rounded"
            >
              Close
            </button>
          </div>

          <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto text-xs">
            <p className="text-[#5C6875] bg-[#F7F5EF] border border-[#E3E7E8] rounded-xl p-3">
              Hello! Select a quick topic below or ask a general question. For tailored advice,
              bookings, or claims assistance, please reach out to our Bokaro office directly.
            </p>

            <div className="flex flex-wrap gap-1.5">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    setSelectedTopic(topic);
                    setCustomReply(null);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-[#F7F5EF] hover:bg-[#142B45] hover:text-white text-[#142B45] border border-[#E3E7E8] font-medium transition-colors"
                >
                  {topic.question}
                </button>
              ))}
            </div>

            {selectedTopic && (
              <div className="rounded-xl border border-[#E3E7E8] bg-white p-3 space-y-1.5">
                <p className="text-[#142B45] leading-relaxed">{selectedTopic.answer}</p>
                <p className="text-[10px] text-[#1F756F] font-medium">{selectedTopic.source}</p>
              </div>
            )}

            {customReply && (
              <div className="rounded-xl border border-[#B89555]/50 bg-[#F7F5EF] p-3 space-y-1.5">
                <p className="text-[#142B45] leading-relaxed">{customReply.text}</p>
                <p className="text-[10px] text-[#5C6875]">{customReply.source}</p>
              </div>
            )}

            <form onSubmit={handleAsk} className="flex gap-2 pt-1">
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Ask a general question..."
                className="flex-1 rounded-lg border border-[#E3E7E8] px-3 py-2 text-xs text-[#142B45]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-lg bg-[#1F756F] text-white font-semibold hover:bg-[#142B45] transition-colors"
              >
                Ask
              </button>
            </form>

            <div className="pt-2 border-t border-[#E3E7E8] flex items-center justify-between text-[11px]">
              <a href="tel:9931178910" className="font-semibold text-[#1F756F] hover:underline">
                Call 9931178910
              </a>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="font-semibold text-[#142B45] hover:underline"
              >
                Request Callback →
              </Link>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setShowBubble(false);
        }}
        aria-expanded={open}
        aria-label="Open help assistant"
        className="h-13 px-4 rounded-full bg-[#1F756F] hover:bg-[#142B45] text-white shadow-lg border-2 border-[#B89555] flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#B89555]" aria-hidden="true" />
        <span>{open ? "Hide Help" : "Ask Assistant"}</span>
      </button>
    </div>
  );
}