const partners = [
  "Microsoft 365",
  "Meraki",
  "Office 365",
  "VoIP",
  "Cloud Backup",
  "Firewalls",
  "Windows Server",
  "Surveillance",
];

export function PartnersSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="section-label-light">Partners</span>
          <h2 className="mt-5 text-[34px] leading-[1.15] font-bold tracking-[-0.03em] text-ink md:text-[44px]">
            Recognized by the best
          </h2>
          <p className="mt-4 max-w-[420px] text-[16px] leading-relaxed text-[#6b7280]">
            We design and support practical stacks around the platforms Harrisburg
            businesses actually rely on—without locking you into bloated bundles.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {partners.map((name) => (
            <div
              key={name}
              className="flex h-[84px] items-center justify-center rounded-[10px] border border-[#e8eaee] bg-[#fafbfc] px-3 text-center text-[13px] font-semibold tracking-tight text-ink"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
