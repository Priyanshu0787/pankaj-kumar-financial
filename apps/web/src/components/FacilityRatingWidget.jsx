import { useState } from "react";

const FACILITY_OPTIONS = [
  { value: "policy_guidance", label: "Policy Guidance" },
  { value: "claim_support", label: "Claim Support" },
  { value: "office_assistance", label: "Office Assistance" }
];

export default function FacilityRatingWidget() {
  const [reviewerName, setReviewerName] = useState("");
  const [facilityAspect, setFacilityAspect] = useState("policy_guidance");
  const [ratingStars, setRatingStars] = useState(5);
  const [feedbackText, setFeedbackText] = useState("");
  const [allowPublicDisplay, setAllowPublicDisplay] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedNote, setSubmittedNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setSubmittedNote("");

    if (!reviewerName.trim() || reviewerName.trim().length < 2) {
      setErrorMsg("Please enter your name (at least 2 characters).");
      return;
    }
    if (!consentGiven) {
      setErrorMsg("Please check the consent box to submit your facility feedback.");
      return;
    }

    const aspectLabel =
      FACILITY_OPTIONS.find((opt) => opt.value === facilityAspect)?.label || "our facility";

    setSubmitting(true);
    try {
      const res = await fetch("/api/facility-ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewerName: reviewerName.trim(),
          ratingStars,
          facilityAspect,
          feedbackText: feedbackText.trim(),
          allowPublicDisplay,
          consentGiven: true
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmittedNote(
          `Thank you, ${reviewerName.trim()}. Your ${ratingStars}-star feedback for ${aspectLabel} was previewed locally (${
            data.error || "API/database pending connection"
          }).`
        );
      } else {
        setSubmittedNote(
          `Thank you, ${reviewerName.trim()}. Your ${ratingStars}-star feedback for ${aspectLabel} was submitted for admin moderation.`
        );
      }
    } catch (_err) {
      setSubmittedNote(
        `Thank you, ${reviewerName.trim()}. Your ${ratingStars}-star feedback for ${aspectLabel} was previewed locally (offline / API not running).`
      );
    } finally {
      setSubmitting(false);
      setFeedbackText("");
      setAllowPublicDisplay(false);
      setConsentGiven(false);
    }
  }

  return (
    <section
      aria-label="Facility rating and feedback"
      className="bg-white border border-[#E3E7E8] rounded-2xl p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1F756F]">
            Client Experience
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#142B45]">
            Rate Our Service Facilities (Out of 5 Stars)
          </h2>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-[#F7F5EF] border border-[#E3E7E8] text-[#5C6875]">
          Moderated before display
        </span>
      </div>

      <p className="mt-2 text-xs sm:text-sm text-[#5C6875]">
        Share feedback on policy guidance, claim support, or office assistance. Please do not enter
        policy numbers, PAN, Aadhaar, bank details, or passwords.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="rating-name" className="block text-xs font-semibold text-[#142B45]">
              Your Name *
            </label>
            <input
              id="rating-name"
              type="text"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              placeholder="Enter your name"
              className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
            />
          </div>

          <div>
            <label htmlFor="rating-aspect" className="block text-xs font-semibold text-[#142B45]">
              Facility Area *
            </label>
            <select
              id="rating-aspect"
              value={facilityAspect}
              onChange={(e) => setFacilityAspect(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
            >
              {FACILITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#142B45]">Star Rating *</span>
          <div className="mt-2 flex items-center gap-2" role="radiogroup" aria-label="Star rating out of 5">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= ratingStars;
              return (
                <button
                  key={star}
                  type="button"
                  role="radio"
                  aria-checked={ratingStars === star}
                  aria-label={`${star} out of 5 stars`}
                  onClick={() => setRatingStars(star)}
                  className={`h-10 px-3.5 rounded-lg border text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#142B45] text-[#B89555] border-[#142B45]"
                      : "bg-white text-[#5C6875] border-[#E3E7E8] hover:border-[#142B45]"
                  }`}
                >
                  {star} ★
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="rating-feedback" className="block text-xs font-semibold text-[#142B45]">
            Feedback (Optional)
          </label>
          <textarea
            id="rating-feedback"
            rows={3}
            maxLength={500}
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="Share general feedback on clarity, responsiveness, or office helpfulness..."
            className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
          />
        </div>

        <div className="space-y-2 text-xs text-[#5C6875]">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={allowPublicDisplay}
              onChange={(e) => setAllowPublicDisplay(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#E3E7E8] text-[#1F756F]"
            />
            <span>
              I give explicit permission for my name and feedback to be considered for public display
              after admin approval.
            </span>
          </label>

          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={consentGiven}
              onChange={(e) => setConsentGiven(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#E3E7E8] text-[#1F756F]"
            />
            <span>
              I consent to storing my feedback under the Privacy &amp; Disclosures policy. *
            </span>
          </label>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {errorMsg}
          </p>
        )}

        {submittedNote && (
          <p role="status" className="text-xs font-medium text-[#1F756F] bg-[#F7F5EF] border border-[#1F756F]/30 rounded-lg px-3.5 py-2.5">
            {submittedNote}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2.5 rounded-lg bg-[#1F756F] text-white text-sm font-semibold hover:bg-[#142B45] transition-colors disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Facility Feedback"}
        </button>
      </form>
    </section>
  );
}