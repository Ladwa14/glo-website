
type FacialCareInformationProps = {
  frequency?: string;
};

const careSections = [
  {
    title: "Before Your Visit",
    background: "#F5FBF6",
    items: [
      "Avoid retinol and other active ingredients for 3 days before treatment.",
      "Avoid waxing, epilation or other skin procedures before your appointment.",
    ],
  },
  {
    title: "Aftercare",
    background: "#FFFFFF",
    items: [
      "Avoid active ingredients and serums for 3 days.",
      "Avoid makeup for 24 hours.",
      "Avoid salon treatments for 1 week.",
      "Avoid swimming for 3 days.",
    ],
  },
];

export default function FacialCareInformation({
  frequency = "Every 3–4 weeks",
}: FacialCareInformationProps) {
  return (
    <>
      {/* BEFORE YOUR VISIT & AFTERCARE */}
      {careSections.map((section) => (
        <section
          key={section.title}
          style={{ backgroundColor: section.background }}
          className="px-5 py-8 md:px-9 md:py-16 lg:px-12"
        >
          <div className="mx-auto max-w-[1440px]">

            {/* Section Heading */}
            <div className="mb-3 border-b border-[#DFE8E0] pb-2 md:mb-5 md:pb-4">
              <h2 className="font-[family-name:var(--font-figtree)] text-[14px] font-medium uppercase tracking-[0.04em] text-[#222222] md:text-[15px]">
                {section.title}
              </h2>
            </div>

            {/* Information List */}
            <ul className="list-disc space-y-1 pl-3.5 font-[family-name:var(--font-figtree)] text-[13px] leading-[1.55] text-[#333333] md:space-y-1 md:pl-4 md:text-[15px] md:leading-[1.5]">
              {section.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

          </div>
        </section>
      ))}

      {/* DOWNTIME AND SIDE EFFECTS */}
      <section className="bg-[#F5FBF6] px-5 py-8 md:px-9 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-3 border-b border-[#DFE8E0] pb-2 md:mb-5 md:pb-4">
            <h2 className="font-[family-name:var(--font-figtree)] text-[14px] font-medium uppercase tracking-[0.04em] text-[#222222] md:text-[15px]">
              Downtime or Side Effects
            </h2>
          </div>

          <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.6] text-[#333333] md:text-[15px] md:leading-[1.7]">
            Minimal downtime. Mild temporary redness may occur.
          </p>

        </div>
      </section>

      {/* CONTRAINDICATIONS */}
      <section className="bg-white px-5 py-8 md:px-9 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-3 border-b border-[#E5EAE5] pb-2 md:mb-5 md:pb-4">
            <h2 className="font-[family-name:var(--font-figtree)] text-[14px] font-medium uppercase tracking-[0.04em] text-[#222222] md:text-[15px]">
              Contraindications
            </h2>
          </div>

          <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.6] text-[#333333] md:text-[15px] md:leading-[1.7]">
            Severe inflammatory acne, active rosacea flare-ups or a compromised skin barrier.
          </p>

        </div>
      </section>

      {/* FREQUENCY */}
      <section className="bg-[#F5FBF6] px-5 py-8 md:px-9 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-3 border-b border-[#DFE8E0] pb-2 md:mb-5 md:pb-4">
            <h2 className="font-[family-name:var(--font-figtree)] text-[14px] font-medium uppercase tracking-[0.04em] text-[#222222] md:text-[15px]">
              Frequency
            </h2>
          </div>

          <h3 className="font-[family-name:var(--font-figtree)] text-[13px] font-medium uppercase tracking-[0.03em] text-[#286B4B] md:text-[15px]">
            {frequency}
          </h3>

        </div>
      </section>
    </>
  );
}
