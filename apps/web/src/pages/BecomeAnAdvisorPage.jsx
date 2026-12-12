import { useState } from "react";
import { Link } from "react-router-dom";

const PROCESS_STEPS = [
  {
    step: "Step 1",
    title: "Submit Initial Interest",
    description:
      "Share your basic contact details, city/locality, and contact consent. No Aadhaar, PAN, OTP, password, or bank details are collected on this form."
  },
  {
    step: "Step 2",
    title: "Introductory Discussion",
    description:
      "If your profile aligns with initial review, our Bokaro office may reach out during business hours (Mon–Sat, 10 AM–6 PM) to discuss general expectations."
  },
  {
    step: "Step 3",
    title: "Eligibility & Licensing Process",
    description:
      "Any formal training, examination, or agency/advisor onboarding depends strictly on applicable regulatory rules, insurer/provider criteria, and individual completion."
  }
];

function isValidMobile(phone) {
  const digits = String(phone || "").replace(/[\s\-+]/g, "");
  return /^(?:91)?[6-9]\d{9}$/.test(digits);
}

export default function BecomeAnAdvisorPage() {
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [cityLocality, setCityLocality] = useState("Bokaro Steel City");
  const [email, setEmail] = useState("");
  const [qualification, setQualification] = useState("");
  const [occupation, setOccupation] = useState("");
  const [preferredContactTime, setPreferredContactTime] = useState("Morning (10 AM–1 PM)");
  const [message, setMessage] = useState("");
  const [consentToContact, setConsentToContact] = useState(false);
  const [errors, setErrors] = useState([]);
  const [confirmation, setConfirmation] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = [];

    if (!fullName.trim() || fullName.trim().length < 2) {
      validationErrors.push("Full name is required (at least 2 characters).");
    }
    if (!isValidMobile(mobileNumber)) {
      validationErrors.push("Please enter a valid 10-digit mobile number.");
    }
    if (!cityLocality.trim()) {
      validationErrors.push("City or locality is required.");
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      validationErrors.push("Please enter a valid email address or leave it blank.");
    }
    if (!consentToContact) {
      validationErrors.push("Please provide consent to be contacted regarding your application.");
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setConfirmation(null);
      return;
    }

    setErrors([]);
    setSubmitting(true);
    const payload = {
      fullName: fullName.trim(),
      mobileNumber: mobileNumber.trim(),
      cityLocality: cityLocality.trim(),
      email: email.trim(),
      qualification: qualification.trim(),
      occupation: occupation.trim(),
      preferredContactTime,
      message: message.trim(),
      consentToContact: true
    };

    try {
      const res = await fetch("/api/recruitment-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.referenceCode) {
        setConfirmation({
          refId: data.referenceCode,
          fullName: payload.fullName,
          cityLocality: payload.cityLocality,
          preferredContactTime: payload.preferredContactTime,
          persisted: true
        });
      } else {
        setConfirmation({
          refId: `ADV-${Date.now().toString(36).toUpperCase()}`,
          fullName: payload.fullName,
          cityLocality: payload.cityLocality,
          preferredContactTime: payload.preferredContactTime,
          persisted: false,
          note: data.error || "API/database pending connection; preview generated locally."
        });
      }
    } catch (_err) {
      setConfirmation({
        refId: `ADV-${Date.now().toString(36).toUpperCase()}`,
        fullName: payload.fullName,
        cityLocality: payload.cityLocality,
        preferredContactTime: payload.preferredContactTime,
        persisted: false,
        note: "Offline preview generated locally (API server not running)."
      });
    } finally {
      setSubmitting(false);
      setFullName("");
      setMobileNumber("");
      setEmail("");
      setQualification("");
      setOccupation("");
      setMessage("");
      setConsentToContact(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-7 sm:p-9 shadow-2xs space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
          Advisor Recruitment
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#142B45]">
          Become an Advisor in Bokaro Steel City
        </h1>
        <p className="text-sm sm:text-base text-[#5C6875] leading-relaxed max-w-3xl">
          Explore what working as an insurance advisor involves, how introductory reviews work, and
          how to register your interest with Pankaj Kumar Financial Services.
        </p>

        <div className="rounded-xl bg-[#F7F5EF] border border-[#B89555]/50 p-4 text-xs text-[#142B45] leading-relaxed">
          <strong>Important Disclosure:</strong> Submitting an application does not guarantee income,
          earnings, appointment, licensing approval, or agency onboarding. All advisor onboarding
          remains subject to eligibility criteria, applicable regulatory/insurer requirements, and
          individual effort.
        </div>
      </div>

      <section aria-labelledby="advisor-process-heading" className="space-y-4">
        <h2 id="advisor-process-heading" className="text-2xl font-bold text-[#142B45]">
          How the General Process Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className="bg-white border border-[#E3E7E8] rounded-2xl p-6 shadow-2xs"
            >
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#142B45] text-[#B89555]">
                {item.step}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#142B45]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#5C6875] leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="advisor-form-heading"
        className="bg-white border border-[#E3E7E8] rounded-2xl p-6 sm:p-8 shadow-2xs"
      >
        <h2 id="advisor-form-heading" className="text-2xl font-bold text-[#142B45]">
          Candidate Interest Form
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-[#5C6875]">
          Fields marked with * are required. Do not enter Aadhaar, PAN, bank account details, OTPs,
          or passwords. See our{" "}
          <Link to="/privacy-and-disclosures" className="text-[#1F756F] underline font-medium">
            Privacy &amp; Disclosures
          </Link>{" "}
          page for details.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="adv-name" className="block text-xs font-semibold text-[#142B45]">
                Full Name *
              </label>
              <input
                id="adv-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>

            <div>
              <label htmlFor="adv-mobile" className="block text-xs font-semibold text-[#142B45]">
                Mobile Number *
              </label>
              <input
                id="adv-mobile"
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="10-digit mobile number"
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>

            <div>
              <label htmlFor="adv-city" className="block text-xs font-semibold text-[#142B45]">
                City / Locality *
              </label>
              <input
                id="adv-city"
                type="text"
                value={cityLocality}
                onChange={(e) => setCityLocality(e.target.value)}
                placeholder="e.g., Sector 4, Bokaro Steel City"
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>

            <div>
              <label htmlFor="adv-email" className="block text-xs font-semibold text-[#142B45]">
                Email Address (Optional)
              </label>
              <input
                id="adv-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>

            <div>
              <label htmlFor="adv-qual" className="block text-xs font-semibold text-[#142B45]">
                Educational Qualification (Optional)
              </label>
              <input
                id="adv-qual"
                type="text"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                placeholder="e.g., Graduate / Commerce"
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>

            <div>
              <label htmlFor="adv-occ" className="block text-xs font-semibold text-[#142B45]">
                Current Occupation / Status (Optional)
              </label>
              <input
                id="adv-occ"
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                placeholder="e.g., Salaried / Self-employed / Job seeker"
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="adv-time" className="block text-xs font-semibold text-[#142B45]">
              Preferred Contact Window (Mon–Sat, 10 AM–6 PM)
            </label>
            <select
              id="adv-time"
              value={preferredContactTime}
              onChange={(e) => setPreferredContactTime(e.target.value)}
              className="mt-1.5 w-full sm:w-80 rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
            >
              <option value="Morning (10 AM–1 PM)">Morning (10 AM–1 PM)</option>
              <option value="Afternoon (1 PM–4 PM)">Afternoon (1 PM–4 PM)</option>
              <option value="Late Afternoon (4 PM–6 PM)">Late Afternoon (4 PM–6 PM)</option>
            </select>
          </div>

          <div>
            <label htmlFor="adv-msg" className="block text-xs font-semibold text-[#142B45]">
              Brief Note (Optional)
            </label>
            <textarea
              id="adv-msg"
              rows={3}
              maxLength={600}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share any general questions about getting started..."
              className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#5C6875] cursor-pointer">
            <input
              type="checkbox"
              checked={consentToContact}
              onChange={(e) => setConsentToContact(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#E3E7E8] text-[#1F756F]"
            />
            <span>
              I consent to Pankaj Kumar Financial Services contacting me regarding this advisor
              interest submission and handling my details as described in the Privacy &amp;
              Disclosures notice. *
            </span>
          </label>

          {errors.length > 0 && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-800 space-y-1"
            >
              <p className="font-semibold">Please fix the following before submitting:</p>
              <ul className="list-disc list-inside space-y-0.5">
                {errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {confirmation && (
            <div
              role="status"
              className="rounded-xl bg-[#F7F5EF] border border-[#1F756F]/40 p-4 text-xs sm:text-sm text-[#142B45] space-y-1"
            >
              <p className="font-bold text-[#1F756F]">
                {confirmation.persisted
                  ? `Application Saved (Ref: ${confirmation.refId}) — Stage: New`
                  : `Local Preview Reference: ${confirmation.refId}`}
              </p>
              <p>
                Thank you, <strong>{confirmation.fullName}</strong> ({confirmation.cityLocality}).
                Preferred window: <strong>{confirmation.preferredContactTime}</strong>.
              </p>
              {confirmation.note && (
                <p className="text-xs text-[#5C6875]">{confirmation.note}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 rounded-lg bg-[#1F756F] text-white text-sm font-semibold hover:bg-[#142B45] transition-colors disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Advisor Interest"}
          </button>
        </form>
      </section>
    </div>
  );
}