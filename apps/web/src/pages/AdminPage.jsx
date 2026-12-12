import { useEffect, useState } from "react";

const RECRUITMENT_STAGES = [
  "New",
  "Contacted",
  "Interested",
  "Meeting scheduled",
  "In process",
  "Onboarded",
  "Not proceeding"
];

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [statusBanner, setStatusBanner] = useState("");
  const [uploadingMedia, setUploadingMedia] = useState(false);

  const [profile, setProfile] = useState({
    businessName: "Pankaj Kumar Financial Services",
    advisorName: "Pankaj Kumar",
    addressLine: "Plot No. KD-15, City Centre, Sector 4, Bokaro Steel City, Jharkhand",
    phone: "9931178910",
    email: "pankajlicbokaro@gmail.com",
    officeHours: "Mon-Sat, 10 AM-6 PM; Sunday closed",
    licSinceYear: 1992,
    mdrtYearsSpan: "2001-2020",
    mdrtConsecutiveYears: 20,
    verificationStatus: "unverified_draft"
  });

  const [services, setServices] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  const [enquiries, setEnquiries] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [applications, setApplications] = useState([]);
  const [ratings, setRatings] = useState([]);

  const [newAchievement, setNewAchievement] = useState({
    title: "",
    yearLabel: "",
    category: "trophy_certificate",
    description: "",
    mediaUrl: "",
    mediaPublicId: "",
    verificationStatus: "unverified_draft",
    isPublished: false
  });

  const [newFaq, setNewFaq] = useState({
    question: "",
    answer: "",
    category: "General",
    isPublished: true
  });

  async function loadCmsAndWorkflows() {
    setStatusBanner("");
    try {
      const [cmsRes, wfRes] = await Promise.all([
        fetch("/api/admin/cms/overview", { credentials: "include" }),
        fetch("/api/admin/workflows", { credentials: "include" })
      ]);

      const cmsData = await cmsRes.json();
      if (!cmsRes.ok) {
        setStatusBanner(cmsData.error || "Database not connected yet.");
        return;
      }

      if (cmsData.profile) setProfile((prev) => ({ ...prev, ...cmsData.profile }));
      setServices(Array.isArray(cmsData.services) ? cmsData.services : []);
      setAchievements(Array.isArray(cmsData.achievements) ? cmsData.achievements : []);
      setFaqs(Array.isArray(cmsData.faqs) ? cmsData.faqs : []);
      setAuditLogs(Array.isArray(cmsData.auditLogs) ? cmsData.auditLogs : []);

      if (wfRes.ok) {
        const wfData = await wfRes.json();
        setEnquiries(Array.isArray(wfData.enquiries) ? wfData.enquiries : []);
        setAppointments(Array.isArray(wfData.appointments) ? wfData.appointments : []);
        setApplications(Array.isArray(wfData.applications) ? wfData.applications : []);
        setRatings(Array.isArray(wfData.ratings) ? wfData.ratings : []);
      }
    } catch (_err) {
      setStatusBanner("Unable to reach API for CMS and workflow data.");
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth/me", { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data && data.authenticated) {
          setAdminUser(data.admin);
          loadCmsAndWorkflows();
        }
        setAuthChecked(true);
      })
      .catch(() => {
        if (active) setAuthChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError("");
    setStatusBanner("");

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Sign-in failed.");
        return;
      }
      setPassword("");
      setAdminUser(data.admin);
      await loadCmsAndWorkflows();
    } catch (_err) {
      setAuthError("Unable to reach login endpoint.");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", {
      method: "POST",
      credentials: "include"
    });
    setAdminUser(null);
    setStatusBanner("Signed out.");
  }

  async function handleGalleryFileSelect(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    setUploadingMedia(true);
    setStatusBanner("");

    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("Could not read image file."));
        reader.readAsDataURL(file);
      });

      const base64Data = dataUrl.includes(",") ? dataUrl.split(",").pop() : dataUrl;
      const res = await fetch("/api/admin/cms/media/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          mimeType: file.type,
          base64Data
        })
      });
      const data = await res.json();
      if (!res.ok || !data.mediaUrl) {
        setStatusBanner(
          data.error ||
            "Cloud media upload not configured yet. Set CLOUDINARY_* keys in .env or paste an image URL."
        );
        return;
      }

      setNewAchievement((prev) => ({
        ...prev,
        mediaUrl: data.mediaUrl,
        mediaPublicId: data.mediaPublicId || ""
      }));
      setStatusBanner("Redacted image uploaded to cloud media and linked to achievement draft.");
    } catch (err) {
      setStatusBanner(err.message || "Image upload failed.");
    } finally {
      setUploadingMedia(false);
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    const res = await fetch("/api/admin/cms/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(profile)
    });
    const data = await res.json();
    if (!res.ok) {
      setStatusBanner(data.error || "Failed to save profile.");
      return;
    }
    setStatusBanner("Business profile saved.");
    await loadCmsAndWorkflows();
  }

  async function handleCreateAchievement(e) {
    e.preventDefault();
    if (!newAchievement.title.trim() || !newAchievement.yearLabel.trim() || !newAchievement.description.trim()) {
      setStatusBanner("Achievement title, year label, and description are required.");
      return;
    }
    const res = await fetch("/api/admin/cms/achievements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(newAchievement)
    });
    if (!res.ok) {
      setStatusBanner("Failed to create achievement item.");
      return;
    }
    setNewAchievement({
      title: "",
      yearLabel: "",
      category: "trophy_certificate",
      description: "",
      mediaUrl: "",
      mediaPublicId: "",
      verificationStatus: "unverified_draft",
      isPublished: false
    });
    setStatusBanner("Achievement item created.");
    await loadCmsAndWorkflows();
  }

  async function handleToggleAchievement(item) {
    const res = await fetch(`/api/admin/cms/achievements/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isPublished: !item.isPublished })
    });
    if (res.ok) {
      setStatusBanner("Achievement publication updated.");
      await loadCmsAndWorkflows();
    }
  }

  async function handleCreateFaq(e) {
    e.preventDefault();
    if (!newFaq.question.trim() || !newFaq.answer.trim()) return;
    const res = await fetch("/api/admin/cms/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(newFaq)
    });
    if (res.ok) {
      setNewFaq({ question: "", answer: "", category: "General", isPublished: true });
      setStatusBanner("FAQ added.");
      await loadCmsAndWorkflows();
    }
  }

  async function handleUpdateEnquiryStatus(id, status) {
    const res = await fetch(`/api/admin/workflows/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      setStatusBanner(`Enquiry status updated to ${status}.`);
      await loadCmsAndWorkflows();
    }
  }

  async function handleUpdateAppointmentStatus(apt, status) {
    const res = await fetch(`/api/admin/workflows/appointments/${apt._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        status,
        confirmedDate: apt.confirmedDate || apt.preferredDate,
        confirmedSlot: apt.confirmedSlot || apt.preferredSlot
      })
    });
    const data = await res.json();
    if (res.ok) {
      setStatusBanner(
        status === "Confirmed"
          ? `Appointment ${apt.referenceCode} confirmed; user email/SMS confirmation hook ran.`
          : `Appointment ${apt.referenceCode} updated to ${status}.`
      );
      if (data.notificationOutcome) await loadCmsAndWorkflows();
    }
  }

  async function handleUpdateCandidateStage(appItem, stage) {
    const res = await fetch(`/api/admin/workflows/recruitment/${appItem._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ stage })
    });
    if (res.ok) {
      setStatusBanner(
        stage === "Meeting scheduled"
          ? `Candidate ${appItem.referenceCode} moved to Meeting scheduled; confirmation hook ran.`
          : `Candidate ${appItem.referenceCode} moved to ${stage}.`
      );
      await loadCmsAndWorkflows();
    }
  }

  async function handleToggleRatingApproval(ratingItem) {
    const res = await fetch(`/api/admin/workflows/ratings/${ratingItem._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isApprovedForPublic: !ratingItem.isApprovedForPublic })
    });
    if (res.ok) {
      setStatusBanner("Facility rating moderation state updated.");
      await loadCmsAndWorkflows();
    }
  }

  if (!authChecked) {
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-[#E3E7E8] rounded-2xl p-8 text-sm text-[#5C6875]">
          Checking admin session...
        </div>
      </section>
    );
  }

  if (!adminUser) {
    return (
      <section className="max-w-md mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white border border-[#E3E7E8] rounded-2xl p-7 sm:p-8 shadow-2xs space-y-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
              Protected Owner Access
            </span>
            <h1 className="mt-1 text-2xl font-bold text-[#142B45]">Admin Sign In</h1>
            <p className="mt-1.5 text-xs text-[#5C6875]">
              Single-owner portal for Pankaj Kumar Financial Services. Public account registration is
              disabled.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-[#142B45]">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pankajlicbokaro@gmail.com"
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-[#142B45]">
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#142B45]"
              />
            </div>

            {authError && (
              <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {authError}
              </p>
            )}

            {statusBanner && (
              <p role="status" className="text-xs font-medium text-[#5C6875] bg-[#F7F5EF] border border-[#E3E7E8] rounded-lg px-3 py-2">
                {statusBanner}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-[#142B45] text-white text-sm font-semibold hover:bg-[#1F756F] transition-colors"
            >
              Sign In to Admin Portal
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-[#142B45] text-white rounded-2xl p-6 sm:p-7 border border-[#B89555]/40 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B89555]">
            Admin Dashboard • Media, Workflows &amp; CMS
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
            Pankaj Kumar Financial Services Operations
          </h1>
          <p className="mt-1 text-xs text-white/80">Signed in as {adminUser.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold border border-white/20"
        >
          Sign Out
        </button>
      </div>

      {statusBanner && (
        <div role="status" className="rounded-xl bg-white border border-[#1F756F]/40 px-4 py-3 text-xs sm:text-sm text-[#142B45]">
          {statusBanner}
        </div>
      )}

      <section className="bg-white border border-[#E3E7E8] rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-[#142B45]">
          Appointment Requests ({appointments.length})
        </h2>
        <div className="divide-y divide-[#E3E7E8] text-xs">
          {appointments.map((apt) => (
            <div key={apt._id} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold text-[#142B45]">
                  {apt.referenceCode} • {apt.name} ({apt.phone})
                </p>
                <p className="text-[#5C6875]">
                  Requested: {apt.preferredDate} • {apt.preferredSlot} • Status: {apt.status}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleUpdateAppointmentStatus(apt, "Confirmed")}
                  className="px-3 py-1.5 rounded-lg bg-[#1F756F] text-white font-semibold"
                >
                  Confirm &amp; Notify
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdateAppointmentStatus(apt, "Cancelled")}
                  className="px-3 py-1.5 rounded-lg border border-[#E3E7E8] text-[#5C6875] font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border border-[#E3E7E8] rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-[#142B45]">
          7-Stage Advisor Recruitment Pipeline ({applications.length})
        </h2>
        <div className="divide-y divide-[#E3E7E8] text-xs">
          {applications.map((appItem) => (
            <div key={appItem._id} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold text-[#142B45]">
                  {appItem.referenceCode} • {appItem.fullName} ({appItem.mobileNumber})
                </p>
                <p className="text-[#5C6875]">
                  {appItem.cityLocality} • Current Stage: {appItem.stage}
                </p>
              </div>
              <select
                value={appItem.stage}
                onChange={(e) => handleUpdateCandidateStage(appItem, e.target.value)}
                className="rounded-lg border border-[#E3E7E8] bg-[#F7F5EF] px-3 py-1.5 text-xs font-semibold text-[#142B45]"
              >
                {RECRUITMENT_STAGES.map((stageName) => (
                  <option key={stageName} value={stageName}>
                    {stageName}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E3E7E8] rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#142B45]">Enquiries ({enquiries.length})</h2>
          <div className="divide-y divide-[#E3E7E8] text-xs">
            {enquiries.map((enq) => (
              <div key={enq._id} className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-[#142B45]">
                    {enq.referenceCode} • {enq.name}
                  </p>
                  <p className="text-[#5C6875]">
                    {enq.phone} • {enq.serviceCategory} • {enq.status}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleUpdateEnquiryStatus(enq._id, "Contacted")}
                  className="px-2.5 py-1 rounded border border-[#142B45] font-semibold"
                >
                  Mark Contacted
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E3E7E8] rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#142B45]">
            5-Star Facility Ratings Moderation ({ratings.length})
          </h2>
          <div className="divide-y divide-[#E3E7E8] text-xs">
            {ratings.map((rt) => (
              <div key={rt._id} className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-[#142B45]">
                    {rt.reviewerName} — {rt.ratingStars} ★
                  </p>
                  <p className="text-[#5C6875]">
                    {rt.facilityAspect} • Permission: {rt.allowPublicDisplay ? "Yes" : "No"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleRatingApproval(rt)}
                  className="px-2.5 py-1 rounded border border-[#1F756F] text-[#1F756F] font-semibold"
                >
                  {rt.isApprovedForPublic ? "Unapprove" : "Approve Public"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white border border-[#E3E7E8] rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-[#142B45]">Business Profile &amp; Verification</h2>
        <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-[#142B45]">Business Name</label>
            <input
              type="text"
              value={profile.businessName}
              onChange={(e) => setProfile({ ...profile, businessName: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#142B45]">Verification Status</label>
            <select
              value={profile.verificationStatus}
              onChange={(e) => setProfile({ ...profile, verificationStatus: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
            >
              <option value="unverified_draft">unverified_draft</option>
              <option value="verified_approved">verified_approved</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block font-semibold text-[#142B45]">Office Address</label>
            <input
              type="text"
              value={profile.addressLine}
              onChange={(e) => setProfile({ ...profile, addressLine: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#1F756F] text-white text-sm font-semibold hover:bg-[#142B45]"
            >
              Save Business Profile
            </button>
          </div>
        </form>
      </section>

      <section className="bg-white border border-[#E3E7E8] rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-[#142B45]">
          Trophies &amp; Certificates Gallery CMS (Redacted Images Only)
        </h2>
        <p className="text-xs text-[#5C6875]">
          Upload redacted JPEG/PNG/WebP images (max 3 MB). Never upload PAN, Aadhaar, bank
          details, OTPs, passwords, or customer policy documents.
        </p>

        <form onSubmit={handleCreateAchievement} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <input
            type="text"
            placeholder="Title (e.g., MDRT Trophy 2019)"
            value={newAchievement.title}
            onChange={(e) => setNewAchievement({ ...newAchievement, title: e.target.value })}
            className="rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Year / Span (e.g., 2001-2020)"
            value={newAchievement.yearLabel}
            onChange={(e) => setNewAchievement({ ...newAchievement, yearLabel: e.target.value })}
            className="rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
          />
          <select
            value={newAchievement.verificationStatus}
            onChange={(e) => setNewAchievement({ ...newAchievement, verificationStatus: e.target.value })}
            className="rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
          >
            <option value="unverified_draft">unverified_draft</option>
            <option value="verified_approved">verified_approved</option>
          </select>

          <div className="sm:col-span-2">
            <label className="block font-semibold text-[#142B45] mb-1">
              Upload Redacted Trophy / Certificate Image
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleGalleryFileSelect}
              disabled={uploadingMedia}
              className="w-full rounded-lg border border-[#E3E7E8] bg-[#F7F5EF] px-3 py-1.5 text-xs"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-[#142B45] pt-5">
            <input
              type="checkbox"
              checked={newAchievement.isPublished}
              onChange={(e) => setNewAchievement({ ...newAchievement, isPublished: e.target.checked })}
            />
            <span>Publish to public gallery</span>
          </label>

          <input
            type="text"
            placeholder="Or paste cloud image URL"
            value={newAchievement.mediaUrl}
            onChange={(e) => setNewAchievement({ ...newAchievement, mediaUrl: e.target.value })}
            className="sm:col-span-3 rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
          />

          <textarea
            rows={2}
            placeholder="Description / caption (never include PAN, bank, or policy numbers)"
            value={newAchievement.description}
            onChange={(e) => setNewAchievement({ ...newAchievement, description: e.target.value })}
            className="sm:col-span-3 rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
          />

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={uploadingMedia}
              className="px-4 py-2 rounded-lg bg-[#142B45] text-white text-xs font-semibold hover:bg-[#1F756F]"
            >
              {uploadingMedia ? "Uploading Image..." : "Add Achievement Item"}
            </button>
          </div>
        </form>

        <div className="divide-y divide-[#E3E7E8] text-xs">
          {achievements.map((item) => (
            <div key={item._id} className="py-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-bold text-[#142B45]">{item.title}</p>
                <p className="text-[#5C6875]">
                  {item.yearLabel} • {item.verificationStatus}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleToggleAchievement(item)}
                className="px-3 py-1.5 rounded-lg border border-[#142B45] font-semibold text-[#142B45]"
              >
                {item.isPublished ? "Unpublish" : "Publish"}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E3E7E8] rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#142B45]">FAQs ({faqs.length})</h2>
          <form onSubmit={handleCreateFaq} className="space-y-3 text-xs">
            <input
              type="text"
              placeholder="Question"
              value={newFaq.question}
              onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
              className="w-full rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Answer"
              value={newFaq.answer}
              onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
              className="w-full rounded-lg border border-[#E3E7E8] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#1F756F] text-white font-semibold"
            >
              Add FAQ
            </button>
          </form>
        </div>

        <div className="bg-white border border-[#E3E7E8] rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#142B45]">Recent Audit Log ({auditLogs.length})</h2>
          <p className="text-xs text-[#5C6875]">
            Published services count: {services.length}. Recent admin actions appear below when
            MongoDB is connected:
          </p>
          <ul className="space-y-2 text-xs max-h-48 overflow-y-auto">
            {auditLogs.map((log) => (
              <li key={log._id} className="p-2.5 rounded-lg bg-[#F7F5EF] border border-[#E3E7E8]">
                <strong className="text-[#142B45]">{log.action}</strong> — {log.summary}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}