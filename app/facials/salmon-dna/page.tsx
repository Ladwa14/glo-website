
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const facial = {
  category: "Facial",
  name: "SALMON DNA",
  subtitle: "REPAIR + RENEW",

  description:
    "An advanced PDRN-powered skin treatment designed to support skin renewal, improve elasticity and restore a smoother, healthier-looking complexion.",

  memberPrice: "₹8,500",
  dropPrice: "₹10,000",
  duration: "60 minutes",

  concerns: [
    "Fine lines and early wrinkles",
    "Loss of elasticity and resilience",
    "Uneven skin texture",
    "Post-acne textural irregularities",
    "Dull, tired-looking skin",
    "Skin showing early signs of ageing",
  ],

  image:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85",
};

const skinGoals = [
  { title: "Hydration", rating: 5 },
  { title: "Brightening", rating: 4 },
  { title: "Even tone", rating: 4 },
  { title: "Clarity", rating: 4 },
  { title: "Texture", rating: 5 },
  { title: "Firmness", rating: 5 },
];

const salmonFormula = [
  {
    name: "PDRN (SALMON DNA)",
    subtitle: "Skin renewal + regeneration support",
    description:
      "Purified DNA fragments used in regenerative aesthetics for their potential to support tissue repair and skin recovery pathways. PDRN helps support skin resilience, elasticity and the appearance of improved texture.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "HYALURONIC ACID",
    subtitle: "Hydration + skin suppleness",
    description:
      "A moisture-binding ingredient that helps improve hydration, softness and skin comfort while supporting a smoother-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
  },
];

const salmonSteps = [
  {
    number: "01",
    title: "Consultation & Skin Analysis",
    whatWeDo:
      "A personalised skin assessment to understand your skin type, concerns, sensitivity, medical history and suitability for treatment.",
    whyItMatters:
      "Helps tailor the treatment to your skin's needs, with particular attention to texture, hydration, elasticity and visible signs of ageing.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "Deep Cleansing",
    whatWeDo:
      "Begin with our signature cleansing ritual, using carefully selected professional formulations to remove impurities, excess oil and surface buildup.",
    whyItMatters:
      "Prepares the skin for the subsequent treatment steps, creating a clean and balanced starting point.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "Steam & Ultrasonic Cavitation",
    whatWeDo:
      "Gentle steam is followed by ultrasonic cleansing to loosen surface buildup and address visible pore congestion.",
    whyItMatters:
      "Helps remove accumulated impurities and refine the skin's surface, preparing it for the rejuvenation-focused stages that follow.",
    duration: "10 minutes",
  },
  {
    number: "04",
    title: "Facial Massage & LED Therapy",
    whatWeDo:
      "Our signature facial massage combines gentle, sculpting movements with LED light therapy selected according to the skin's needs.",
    whyItMatters:
      "Massage promotes relaxation, while selected LED wavelengths provide additional skin-conditioning support as part of the rejuvenation experience.",
    duration: "15 minutes",
  },
  {
    number: "05",
    title: "PDRN Infusion",
    whatWeDo:
      "A concentrated PDRN formulation is evenly infused into the skin using a precision-controlled microneedling device.",
    whyItMatters:
      "The controlled depth allows for even distribution of PDRN, giving the skin an immediate glow while improving the appearance of fine lines and other early signs of ageing.",
    duration: "10 minutes",
  },
  {
    number: "06",
    title: "Hydrating & Recovery Mask",
    whatWeDo:
      "A hydrating mask is applied to replenish moisture and comfort the skin following microneedling.",
    whyItMatters:
      "Helps soothe temporary sensitivity, support hydration and leave the skin feeling softer and more comfortable.",
    duration: "10 minutes",
  },
];

const salmonTechnologies = [
  {
    name: "Nano Infusion Device",
    what:
      "A precision-based skin rejuvenation device designed to enhance the infusion of targeted skincare formulations.",
    how:
      "The device uses controlled depth settings to create micro-injuries in the skin, allowing for even distribution of skincare formulations.",
    why:
      "To infuse the selected PDRN formulation, supporting skin rejuvenation and renewal while giving the skin a radiant glow from within.",
    benefits:
      "Supports skin rejuvenation, improves the appearance of fine lines and uneven texture, and enhances overall skin radiance.",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "LED Light Therapy",
    what:
      "A non-invasive light-based technology that delivers selected wavelengths to the skin.",
    how:
      "Specific wavelengths interact with light-sensitive components in skin cells, producing biological responses that depend on the wavelength, intensity and treatment protocol.",
    why:
      "LED therapy complements the rejuvenation-focused facial by providing additional skin-conditioning support.",
    benefits:
      "Depending on the wavelength used, LED therapy may help support skin recovery and improve the appearance of redness.",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=85",
  },
];

const careInformation = [
  {
    title: "Before Your Visit",
    items: [
      "Avoid retinol and other active ingredients for 3 days before treatment.",
      "Avoid waxing, epilation or other skin procedures before your appointment.",
    ],
  },
  {
    title: "Aftercare",
    items: [
      "Avoid active ingredients and serums for 3 days.",
      "Avoid makeup for 24 hours.",
      "Avoid salon treatments for 1 week.",
      "Avoid swimming for 3 days.",
    ],
  },
];

export default function SalmonDNAFacialPage() {
  return (
    <>
      <main className="w-full overflow-hidden bg-white">
        {/* SECOND HEADER */}
        <InnerPageHeader />

        {/* INDIVIDUAL FACIAL HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2">
          {/* LEFT IMAGE */}
          <div className="relative min-h-[100svh] bg-[#777777] md:min-h-[calc(100vh-110px)]">
            <img
              src={facial.image}
              alt={facial.name + " facial treatment"}
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />

            {/* Breadcrumb */}
            <div className="absolute bottom-6 left-6 top-auto z-10 text-[13px] md:bottom-auto md:left-8 md:top-7">
              <div className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-figtree)] text-[12px] text-white">
                <a href="/" className="hover:underline">
                  Home
                </a>
                <span>•</span>
                <a href="/facials" className="hover:underline">
                  Treatments
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col justify-center bg-white px-6 py-10 md:px-8 lg:px-12 xl:px-14 md:py-12">
            <div className="mb-5 flex items-center gap-3 font-[family-name:var(--font-figtree)] text-[13px] text-[#888888]">
              <span>{facial.category}</span>
              <span>•</span>
              <span>{facial.name}</span>
            </div>

            <h1 className="font-[family-name:var(--font-figtree)] text-[30px] font-normal leading-tight tracking-[-0.7px] text-[#222222] md:text-[36px]">
              {facial.name}
            </h1>

            <h2 className="mt-1 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#286B4B]">
              {facial.subtitle}
            </h2>

            <p className="mt-3 max-w-[580px] font-[family-name:var(--font-figtree)] text-[13px] leading-[1.6] text-[#333333] md:text-[15px]">
              {facial.description}
            </p>

            {/* Pricing */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-[#E8E8E8] pb-6 font-[family-name:var(--font-figtree)] text-[12px]">
              <span className="text-[#25A866] text-[15px]">
                Member: {facial.memberPrice}
              </span>
              <span className="text-[#888888] text-[15px]">•</span>
              <span className="text-[#222222] text-[15px]">
                Drop-in: {facial.dropPrice}
              </span>
            </div>

            {/* Duration */}
            <div className="mt-5 grid grid-cols-[90px_1fr] items-center gap-3 font-[family-name:var(--font-figtree)] text-[12px]">
              <span className="text-[#888888] text-[15px]">
                Duration
              </span>
              <span className="text-[#333333] text-[15px]">
                {facial.duration}
              </span>
            </div>

            {/* Skin Concerns */}
            <div className="mt-5 grid grid-cols-[90px_1fr] gap-3">
              <span className="pt-0.5 font-[family-name:var(--font-figtree)] text-[15px] text-[#888888]">
                Skin Concerns
              </span>

              <ul className="list-disc space-y-1 pl-4 font-[family-name:var(--font-figtree)] text-[15px] leading-[1.45] text-[#333333]">
                {facial.concerns.map((concern) => (
                  <li key={concern}>{concern}</li>
                ))}
              </ul>
            </div>

            {/* Book Now */}
            <div className="mt-6 w-full md:mt-6">
              <a
                href="/book"
                className="flex w-full items-center justify-center bg-[#286B4B] px-6 py-4 font-[family-name:var(--font-figtree)] text-[20px] font-normal text-white transition-colors duration-300 hover:bg-[#005C38] md:inline-flex md:w-auto md:min-w-[135px] md:px-7 md:py-3 md:text-[15px]"
              >
                Book Now
              </a>
            </div>
          </div>
        </section>

        {/* WHAT IT IS */}
        <section className="bg-[#F5FBF6] px-6 py-12 md:px-9 md:py-16 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-5 border-b border-[#DFE8E0] pb-3">
              <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                What Is It?
              </h2>
            </div>

            <p className="max-w-[1100px] font-[family-name:var(--font-figtree)] text-[12px] leading-[1.7] text-[#333333] md:text-[15px]">
              A new generation of skin rejuvenation. SALMON DNA combines
              the infusion of a concentrated Spanish PDRN and hyaluronic
              acid formulation with targeted hydration. Designed to
              support the skin's natural repair processes, it targets
              visible signs of ageing, uneven texture and reduced
              elasticity, helping skin appear smoother, more supple and
              revitalised over time.
            </p>
          </div>
        </section>

        {/* WHAT THIS FACIAL TARGETS */}
        <section className="bg-white px-6 py-10 md:px-9 md:py-16 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-4 border-b border-[#E5EAE5] pb-3 md:mb-6 md:pb-3">
              <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                What This Facial Targets
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-0 sm:grid-cols-3 sm:gap-y-5 lg:grid-cols-6">
              {skinGoals.map((goal) => (
                <div
                  key={goal.title}
                  className="flex items-center justify-between border-b border-[#E8EDE8] py-4 last:border-0 sm:justify-between sm:border-r sm:border-b-0 sm:py-0 sm:pr-3 sm:last:border-0 lg:pr-4"
                >
                  <span className="font-[family-name:var(--font-figtree)] text-[15px] text-[#333333] md:text-[15px]">
                    {goal.title}
                  </span>

                  <div className="flex shrink-0 items-center gap-[4px]">
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`h-[13px] w-[13px] rounded-full border border-[#25B66A] md:h-[7px] md:w-[7px] ${
                          dot <= goal.rating
                            ? "bg-[#25B66A]"
                            : "bg-transparent"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 font-[family-name:var(--font-figtree)] text-[11px] leading-relaxed text-[#888888] md:text-[12px]">
              *Ratings represent the intended focus of the treatment, not
              guaranteed clinical outcomes.
            </p>
          </div>
        </section>

        {/* THE FORMULA */}
        <FacialFormula ingredients={salmonFormula} />

        {/* YOUR FACIAL STEP BY STEP */}
        <FacialStepsAndFrequency steps={salmonSteps} />

        {/* TECHNOLOGY & TOOLS */}
        <FacialTechnology
          technologies={salmonTechnologies}
          initialActiveIndex={0}
        />

        {/* BEFORE YOUR VISIT & AFTERCARE */}
        <section className="bg-[#F5FBF6] px-6 py-12 md:px-9 md:py-16 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
              {careInformation.map((section) => (
                <div key={section.title}>
                  <div className="mb-5 border-b border-[#DFE8E0] pb-3">
                    <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                      {section.title}
                    </h2>
                  </div>

                  <ul className="list-disc space-y-3 pl-5 font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#333333] md:text-[15px]">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Downtime / Side Effects */}
            <div className="mt-10 border-t border-[#DFE8E0] pt-6">
              <h2 className="mb-3 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                Downtime or Side Effects
              </h2>
              <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#333333] md:text-[15px]">
                Mild redness may occur for 24–48 hours.
              </p>
            </div>

            {/* Contraindications */}
            <div className="mt-8 border-t border-[#DFE8E0] pt-6">
              <h2 className="mb-3 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                Contraindications
              </h2>
              <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#333333] md:text-[15px]">
                Active skin infections, cold sores, open wounds or known
                allergies to the treatment formulations.
              </p>
            </div>

            {/* Frequency */}
            <div className="mt-8 border-t border-[#DFE8E0] pt-6">
              <h2 className="mb-3 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                Frequency
              </h2>
              <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#333333] md:text-[15px]">
                Every 4–6 weeks for 6 sessions.
              </p>
            </div>
          </div>
        </section>

        {/* MORE TREATMENTS */}
        <MoreTreatments />
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
