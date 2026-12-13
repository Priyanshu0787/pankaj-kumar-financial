import { useState } from "react";
import { Link } from "react-router-dom";

const QUICK_PROMPTS = [
  {
    q: "Office hours & location?",
    a: "The office is at Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand (Mon–Sat, 10 AM–6 PM; Sunday closed). Phone: 9931178910, Email: pankajlicbokaro@gmail.com."
  },
  {
    q: "Is booking instant?",
    a: "No. Submitting an appointment form records an appointment request; confirmation happens only after office review and acceptance."
  },
  {
    q: "Privacy & documents rule?",
    a: "Never enter Aadhaar, PAN, bank details, OTPs, passwords, or customer policy documents here. Check Privacy & Disclosures for details."
  }
];

export default function CornerAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState(
    "Ask a general question about office hours, appointment requests, or privacy boundaries. Do not share PAN, Aadhaar, bank details, OTPs, passwords, or policy documents."
  );
  const [citations, setCitations] = useState([]);

  async function handleAsk(e) {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;

    try {
      const res = await fetch("/api/assistant/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed })
      });
      if (res.ok) {
        const data = await res.json();
        setReply(data.answer || reply);
        setCitations(Array.isArray(data.citations) ? data.citations : []);
        setQuestion("");
        return;
      }
    } catch (_err) {}

    const matched = QUICK_PROMPTS.find((item) =>
      trimmed.toLowerCase().includes(item.q.split(" ")[0].toLowerCase())
    );
    setReply(
      matched
        ? matched.a
        : "This assistant provides general office and disclosure information only. Please call 9931178910 or visit the Contact page for specific requests."
    );
    setCitations([]);
    setQuestion("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="Info assistant"
          className="mb-3 w-80 sm:w-96 rounded-2xl bg-white border border-[#142B45]/20 shadow-2xl overflow-hidden"
        >
          <div className="bg-[#142B45] text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#B89555] uppercase">
                Info Assistant
              </p>
              <p className="text-[11px] text-white/80">
                General info only • No sensitive IDs or OTPs
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/20"
            >
              ✕
            </button>
          </div>

          <div className="p-4 space-y-3 max-h-80 overflow-y-auto text-xs text-[#5C6875]">
            <p className="rounded-xl bg-[#F7F5EF] p-3 text-[#142B45] leading-relaxed">{reply}</p>

            {citations.length > 0 && (
              <div className="space-y-1">
                <p className="font-semibold text-[#142B45]">Sources:</p>
                <div className="flex flex-wrap gap-1.5">
                  {citations.map((c) => (
                    <Link
                      key={c.id}
                      to={c.route || "/privacy-and-disclosures"}
                      className="px-2 py-0.5 rounded bg-[#F7F5EF] border border-[#E3E7E8] text-[#1F756F] font-medium"
                    >
                      {c.sourceTitle}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6875]">
                Quick Topics
              </p>
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => {
                    setReply(item.a);
                    setCitations([]);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg border border-[#E3E7E8] hover:border-[#1F756F] hover:bg-[#F7F5EF]/60 text-[#142B45] font-medium transition-colors"
                >
                  {item.q}
                </button>
              ))}
            </div>

            <form onSubmit={handleAsk} className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a general question..."
                className="flex-1 rounded-lg border border-[#E3E7E8] px-2.5 py-1.5 text-xs text-[#142B45]"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-[#1F756F] text-white font-semibold hover:bg-[#142B45]"
              >
                Ask
              </button>
            </form>

            <div className="pt-1 border-t border-[#E3E7E8] flex items-center justify-between text-[11px]">
              <Link to="/faqs" className="text-[#1F756F] font-semibold hover:underline">
                View FAQs
              </Link>
              <Link to="/contact" className="text-[#142B45] font-semibold hover:underline">
                Contact Office
              </Link>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open info assistant"
        className="flex items-center gap-2 rounded-full bg-[#1F756F] hover:bg-[#142B45] text-white px-4 py-3 shadow-lg border border-[#B89555]/50 transition-colors"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#B89555]" aria-hidden="true" />
        <span className="text-xs sm:text-sm font-semibold">Ask Info</span>
      </button>
    </div>
  );
}