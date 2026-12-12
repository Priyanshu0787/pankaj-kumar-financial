import { useState } from "react";
import { Link } from "react-router-dom";
import FacilityRatingWidget from "../components/FacilityRatingWidget.jsx";

const SERVICE_OPTIONS = [
  { value: "lic_life_insurance", label: "LIC Life-Insurance Assistance" },
  { value: "health_insurance", label: "Health Insurance (HDFC ERGO / Niva Bupa)" },
  { value: "motor_insurance", label: "Motor Insurance (Tata AIG)" },
  { value: "mutual_funds", label: "Mutual-Fund-Related Services" },
  { value: "other", label: "General Office / Other Enquiry" }
];

function isValidMobile(phone) {
  const digits = String(phone || "").replace(/[\s\-+]/g, "");
  return /^(?:91)?[6-9]\d{9}$/.test(digits);
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceCategory, setServiceCategory] = useState("lic_life_insurance");
  const [requestType, setRequestType] = useState("enquiry");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredSlot, setPreferredSlot] = useState("10:30 AM – 12:00 PM");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState([]);
  const [submissionSummary, setSubmissionSummary] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const whatsappUrl = `https://wa.me/919931178910?text=${encodeURIComponent(
    "Hello Pankaj Kumar Financial Services, I would like to connect regarding your services in Bokaro Steel City."
  )}`;

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = [];

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.push("Your name is required (at least 2 characters).");
    }
    if (!isValidMobile(phone)) {
      nextErrors.push("A valid 10-digit mobile number is required.");
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.push("Please enter a valid email address or leave it blank.");
    }
    if (requestType === "appointment" && !preferredDate) {
      nextErrors.push("Please select a preferred date for an appointment request.");
    }
    if (!consent) {
      nextErrors.push("Consent is required to submit your request.");
    }

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      setSubmissionSummary(null);
      return;
    }

    setErrors([]);
    setSubmitting(true);
    const serviceLabel =
      SERVICE_OPTIONS.find((opt) => opt.value === serviceCategory)?.label || serviceCategory;

    const endpoint = requestType === "appointment" ? "/api/appointments" : "/api/enquiries";
    const bodyPayload =
      requestType === "appointment"
        ? {
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            serviceCategory,
            preferredDate,
            preferredSlot,
            notes: notes.trim(),
            consent: true
          }
        : {
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            serviceCategory,
            notes: notes.trim(),
            consent: true
          };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyPayload)
      });
      const data = await res.json();
      setSubmissionSummary({
        refCode: data.referenceCode || `REQ-${Date.now().toString(36).toUpperCase()}`,
        name: name.trim(),
        requestType,
        serviceLabel,
        preferredDate,
        preferredSlot,
        persisted: Boolean(res.ok && data.referenceCode),
        note:
          !res.ok && data.error
            ? `${data.error} (Local preview shown until database is connected.)`
            : ""
      });
    } catch (_err) {
      setSubmissionSummary({
        refCode: `REQ-${Date.now().toString(36).toUpperCase()}`,
        name: name.trim(),
        requestType,
        serviceLabel,
        preferredDate,
        preferredSlot,
        persisted: false,
        note: "Offline preview generated locally (API server not running)."
      });
    } finally {
      setSubmitting(false);
      setName("");
      setPhone("");
      setEmail("");
      setPreferredDate("");
      setNotes("");
      setConsent(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-7 sm:p-9 shadow-2xs space-y-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
          Contact &amp; Office Location
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#142B45]">
          Visit or Reach Our Bokaro Office
        </h1>
        <p className="text-sm sm:text-base text-[#5C6875] leading-relaxed max-w-3xl">
          Submit an enquiry or request an appointment slot. Appointments are recorded as{" "}
          <strong className="text-[#142B45]">requests</strong> until reviewed and accepted by the
          office—they are not auto-confirmed bookings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#142B45] text-white rounded-2xl p-6 sm:p-7 border border-[#B89555]/40 space-y-4">
            <h2 className="text-xl font-bold text-white">Office Details</h2>
            <div className="space-y-3 text-xs sm:text-sm text-white/85">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#B89555] font-semibold">
                  Address
                </p>
                <p className="mt-0.5">
                  Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#B89555] font-semibold">
                  Business Hours
                </p>
                <p className="mt-0.5">Mon–Sat, 10 AM–6 PM • Sunday Closed</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#B89555] font-semibold">
                  Phone &amp; Email
                </p>
                <p className="mt-0.5">
                  Phone:{" "}
                  <a href="tel:9931178910" className="underline hover:text-[#B89555]">
                    9931178910
                  </a>
                </p>
                <p className="mt-0.5">
                  Email:{" "}
                  <a href="mailto:pankajlicbokaro@gmail.com" className="underline hover:text-[#B89555]">
                    pankajlicbokaro@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href="tel:9931178910"
                className="px-4 py-2 rounded-lg bg-[#B89555] text-[#142B45] text-xs font-bold hover:bg-white transition-colors"
              >
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#1F756F] text-white text-xs font-semibold hover:bg-white hover:text-[#142B45] transition-colors"
              >
                WhatsApp Prefill
              </a>
            </div>
          </div>

          <div className="bg-white border border-[#E3E7E8] rounded-2xl p-6 text-xs text-[#5C6875] space-y-2">
            <p className="font-bold text-[#142B45] text-sm">Map &amp; Pin Note</p>
            <p>
              Located in Sector 4 City Centre, Bokaro Steel City. Exact GPS map pin / Sector 4
              PIN code confirmation can be added in Phase 0 / Admin CMS.
            </p>
            <p className="text-[#142B45] font-medium">
              Do not submit Aadhaar, PAN, OTPs, passwords, bank details, or customer policy
              documents.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E3E7E8] rounded-2xl p-6 sm:p-8 shadow-2xs">
          <h2 className="text-2xl font-bold text-[#142B45]">
            Enquiry &amp; Appointment Request Form
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#5C6875]">
            Review our{" "}
            <Link to="/privacy-and-disclosures" className="text-[#1F756F] underline font-medium">
              Privacy &amp; Disclosures
            </Link>{" "}
            before submitting.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setRequestType("enquiry")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  requestType === "enquiry"
                    ? "bg-[#142B45] text-white border-[#142B45]"
                    : "bg-[#F7F5EF] text-[#142B45] border-[#E3E7E8]"
                }`}
              >
                General Enquiry
              </button>
              <button
                type="button"
                onClick={() => setRequestType("appointment")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  requestType === "appointment"
                    ? "bg-[#142B45] text-white border-[#142B45]"
                    : "bg-[#F7F5EF] text-[#142B45] border-[#E3E7E8]"
                }`}
              >
                Appointment Request
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="req-name" className="block text-xs font-semibold text-[#142B45]">
                  Your Name *
                </label>
                <input
                  id="req-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
                />
              </div>

              <div>
                <label htmlFor="req-phone" className="block text-xs font-semibold text-[#142B45]">
                  Mobile Number *
                </label>
                <input
                  id="req-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
                />
              </div>

              <div>
                <label htmlFor="req-email" className="block text-xs font-semibold text-[#142B45]">
                  Email Address (Optional, for confirmation)
                </label>
                <input
                  id="req-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
                />
              </div>

              <div>
                <label htmlFor="req-cat" className="block text-xs font-semibold text-[#142B45]">
                  Service Category *
                </label>
                <select
                  id="req-cat"
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {requestType === "appointment" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F7F5EF] border border-[#E3E7E8]">
                <div>
                  <label htmlFor="req-date" className="block text-xs font-semibold text-[#142B45]">
                    Preferred Date (Mon–Sat) *
                  </label>
                  <input
                    id="req-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-white px-3.5 py-2 text-sm text-[#142B45]"
                  />
                </div>

                <div>
                  <label htmlFor="req-slot" className="block text-xs font-semibold text-[#142B45]">
                    Preferred Time Slot (10 AM–6 PM)
                  </label>
                  <select
                    id="req-slot"
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-white px-3.5 py-2 text-sm text-[#142B45]"
                  >
                    <option value="10:30 AM – 12:00 PM">10:30 AM – 12:00 PM</option>
                    <option value="12:00 PM – 2:00 PM">12:00 PM – 2:00 PM</option>
                    <option value="2:30 PM – 4:00 PM">2:30 PM – 4:00 PM</option>
                    <option value="4:00 PM – 5:30 PM">4:00 PM – 5:30 PM</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="req-notes" className="block text-xs font-semibold text-[#142B45]">
                Message / Notes (Optional)
              </label>
              <textarea
                id="req-notes"
                rows={3}
                maxLength={600}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly describe what general assistance you are looking for..."
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#5C6875] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#E3E7E8] text-[#1F756F]"
              />
              <span>
                I consent to Pankaj Kumar Financial Services contacting me about this{" "}
                {requestType === "appointment" ? "appointment request" : "enquiry"} in accordance
                with the Privacy &amp; Disclosures notice. *
              </span>
            </label>

            {errors.length > 0 && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-800 space-y-1"
              >
                <p className="font-semibold">Please check the form inputs:</p>
                <ul className="list-disc list-inside space-y-0.5">
                  {errors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            {submissionSummary && (
              <div
                role="status"
                className="rounded-xl bg-[#F7F5EF] border border-[#1F756F]/40 p-4 text-xs sm:text-sm text-[#142B45] space-y-1"
              >
                <p className="font-bold text-[#1F756F]">
                  {submissionSummary.persisted
                    ? `Request Recorded (Ref: ${submissionSummary.refCode}) — Pending Confirmation`
                    : `Request Preview Recorded (Ref: ${submissionSummary.refCode})`}
                </p>
                <p>
                  Name: <strong>{submissionSummary.name}</strong> • Category:{" "}
                  <strong>{submissionSummary.serviceLabel}</strong>
                  {submissionSummary.requestType === "appointment" &&
                    ` • Requested Slot: ${submissionSummary.preferredDate} (${submissionSummary.preferredSlot})`}
                  .
                </p>
                {submissionSummary.note && (
                  <p className="text-xs text-[#5C6875]">{submissionSummary.note}</p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-lg bg-[#1F756F] text-white text-sm font-semibold hover:bg-[#142B45] transition-colors disabled:opacity-60"
            >
              {submitting
                ? "Submitting..."
                : requestType === "appointment"
                  ? "Submit Appointment Request"
                  : "Submit Enquiry"}
            </button>
          </form>
        </div>
      </div>

      <FacilityRatingWidget />
    </div>
  );
}