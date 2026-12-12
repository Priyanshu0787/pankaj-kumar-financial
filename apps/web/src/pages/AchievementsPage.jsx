import { useEffect, useState } from "react";

const FALLBACK_GALLERY_ITEMS = [
  {
    id: "trophy-slot-1",
    title: "Trophy & Recognition Photo Slot 1",
    yearLabel: "2001–2020 (Verify)",
    category: "trophies",
    verificationLabel: "Awaiting Verified Photo & Certificate Check",
    isPublished: true,
    caption:
      "Placeholder card for your uploaded trophy or recognition photo. Upload redacted public-facing images via Admin CMS once verified.",
    imageUrl: ""
  },
  {
    id: "certificate-slot-2",
    title: "Certificate & Milestone Photo Slot 2",
    yearLabel: "Since 1992",
    category: "certificates",
    verificationLabel: "Awaiting Verified Photo & Certificate Check",
    isPublished: true,
    caption:
      "Placeholder card for a redacted achievement certificate or honor plaque. Never upload PAN, Aadhaar, bank details, or client records.",
    imageUrl: ""
  },
  {
    id: "milestone-slot-3",
    title: "Club & Advisor Honor Photo Slot 3",
    yearLabel: "Official Wording Pending",
    category: "trophies",
    verificationLabel: "Awaiting Official Designation & Award Body Check",
    isPublished: true,
    caption:
      "Placeholder card for Chief Life Insurance Advisor / Chairman's Club display once exact official wording and permissions are confirmed.",
    imageUrl: ""
  }
];

const FILTERS = [
  { key: "all", label: "All Items" },
  { key: "trophies", label: "Trophies & Plaques" },
  { key: "certificates", label: "Redacted Certificates" }
];

function mapApiAchievement(item) {
  const isVerified = item.verificationStatus === "verified_approved";
  return {
    id: item._id || item.id,
    title: item.title,
    yearLabel: item.yearLabel,
    category: item.category === "trophy_certificate" ? "certificates" : "trophies",
    verificationLabel: isVerified
      ? "Verified & Approved"
      : "Awaiting Verification / Draft Note",
    isPublished: item.isPublished !== false,
    caption: item.description || item.caption || "",
    imageUrl: item.mediaUrl || item.imageUrl || ""
  };
}

export default function AchievementsPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activePhoto, setActivePhoto] = useState(null);
  const [galleryItems, setGalleryItems] = useState(FALLBACK_GALLERY_ITEMS);

  useEffect(() => {
    let active = true;
    fetch("/api/content")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.achievements) && data.achievements.length > 0) {
          setGalleryItems(data.achievements.map(mapApiAchievement));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const visibleItems = galleryItems.filter(
    (item) => item.isPublished && (selectedFilter === "all" || item.category === selectedFilter)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="bg-white border border-[#E3E7E8] rounded-2xl p-7 sm:p-9 shadow-2xs space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#1F756F]">
          Milestones &amp; Trophy Gallery
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#142B45]">
          Achievements, Trophies &amp; Certificates
        </h1>
        <p className="text-sm sm:text-base text-[#5C6875] leading-relaxed max-w-3xl">
          This gallery displays trophy and certificate photographs (redacted for public viewing)
          alongside key milestones such as LIC service since 1992 and the 2001–2020 MDRT span once
          each certificate and official title is verified.
        </p>

        <div className="rounded-xl bg-[#F7F5EF] border border-[#B89555]/50 p-4 text-xs text-[#142B45]">
          <strong>Verification &amp; Redaction Policy:</strong> Items marked as awaiting verification
          are shown with verification notes until supporting certificates, awarding bodies, and exact
          titles are confirmed. Only redacted public-facing images should be uploaded—never PAN,
          Aadhaar, bank details, or customer documents.
        </div>
      </div>

      <section aria-labelledby="timeline-strip-heading" className="space-y-4">
        <h2 id="timeline-strip-heading" className="text-2xl font-bold text-[#142B45]">
          Key Milestone Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#142B45] text-white rounded-2xl p-6 border border-[#B89555]/40">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B89555]">
              Since 1992
            </p>
            <h3 className="mt-2 text-lg font-bold">LIC Experience</h3>
            <p className="mt-2 text-xs text-white/80 leading-relaxed">
              Serving clients in Bokaro Steel City since 1992 (confirm exact start date prior to
              final publication).
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E3E7E8] shadow-2xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F756F]">
              2001–2020
            </p>
            <h3 className="mt-2 text-lg font-bold text-[#142B45]">20 Consecutive MDRT Years</h3>
            <p className="mt-2 text-xs text-[#5C6875] leading-relaxed">
              MDRT member for 20 consecutive years (2001–2020)—verify year-by-year certificates and
              approve exact public wording.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E3E7E8] shadow-2xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B89555]">
              Honors
            </p>
            <h3 className="mt-2 text-lg font-bold text-[#142B45]">
              Chief Life Insurance Advisor &amp; Chairman&apos;s Club
            </h3>
            <p className="mt-2 text-xs text-[#5C6875] leading-relaxed">
              Confirm exact official designation and awarding body before final sign-off.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="gallery-heading" className="text-2xl font-bold text-[#142B45]">
            Trophy &amp; Certificate Photo Wall
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery items">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setSelectedFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  selectedFilter === f.key
                    ? "bg-[#142B45] text-white border-[#142B45]"
                    : "bg-white text-[#5C6875] border-[#E3E7E8] hover:text-[#142B45]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#E3E7E8] rounded-2xl overflow-hidden shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="h-52 bg-[#F7F5EF] border-b border-[#E3E7E8] flex flex-col items-center justify-center p-6 text-center">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#B89555] bg-[#142B45] px-3 py-1 rounded-full">
                        {item.yearLabel}
                      </span>
                      <p className="mt-3 text-sm font-semibold text-[#142B45]">
                        Ready for Your Trophy / Certificate Photo
                      </p>
                      <p className="mt-1 text-xs text-[#5C6875]">
                        Upload via Admin CMS (redacted image)
                      </p>
                    </>
                  )}
                </div>

                <div className="p-5 space-y-2">
                  <span className="inline-block text-[11px] font-semibold text-[#1F756F]">
                    {item.verificationLabel}
                  </span>
                  <h3 className="text-lg font-bold text-[#142B45]">{item.title}</h3>
                  <p className="text-xs text-[#5C6875] leading-relaxed">{item.caption}</p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => setActivePhoto(item)}
                  className="w-full py-2 px-3 rounded-lg border border-[#142B45] text-xs font-semibold text-[#142B45] hover:bg-[#142B45] hover:text-white transition-colors"
                >
                  Inspect Card &amp; Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#142B45]/75 p-4 flex items-center justify-center"
        >
          <div className="bg-white border border-[#E3E7E8] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#1F756F]">
                  {activePhoto.yearLabel}
                </span>
                <h3 className="text-xl font-bold text-[#142B45]">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="px-2.5 py-1 rounded-lg border border-[#E3E7E8] text-xs font-semibold text-[#142B45] hover:bg-[#F7F5EF]"
              >
                Close
              </button>
            </div>

            <div className="h-56 rounded-xl bg-[#F7F5EF] border border-[#E3E7E8] flex items-center justify-center p-4 text-center">
              {activePhoto.imageUrl ? (
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              ) : (
                <p className="text-xs text-[#5C6875]">
                  No image file attached yet. Once you upload a redacted trophy or certificate image
                  in the Admin CMS, it will appear in full view here.
                </p>
              )}
            </div>

            <p className="text-xs text-[#5C6875] leading-relaxed">{activePhoto.caption}</p>
            <p className="text-[11px] font-medium text-[#142B45]">
              Status: {activePhoto.verificationLabel}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}