export default function CredentialCrest({ compact = false }) {
  const highlights = [
    {
      label: "LIC Experience",
      value: "Since 1992",
      detail: "Long-standing Bokaro service"
    },
    {
      label: "MDRT Milestone",
      value: "20x (2001–2020)",
      detail: "Subject to certificate check"
    },
    {
      label: "Recognitions",
      value: "CLIA & Chairman's Club",
      detail: "Official wording pending check"
    }
  ];

  return (
    <aside
      aria-label="Experience and credential highlights"
      className={`bg-[#142B45] text-white border border-[#B89555]/50 rounded-2xl shadow-md ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B89555]">
          Credential Crest
        </span>
        <span className="text-[11px] px-2 py-0.5 rounded bg-white/10 text-white/85">
          Verification Pending
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-white/5 border border-white/10 p-3"
          >
            <p className="text-[11px] text-white/75">{item.label}</p>
            <p className="mt-0.5 font-editorial text-sm sm:text-base font-bold text-[#B89555]">
              {item.value}
            </p>
            <p className="mt-1 text-[11px] text-white/70">{item.detail}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}