
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const facial = {
  category: "Facial",
  name: "THE CLEAR",
  subtitle: "CLEAR + TEXTURE",

  description:
    "Targeted exfoliation and pore purification designed to address mild acne, clogged pores and excess oil for clearer, smoother-looking skin and refined texture.",

  memberPrice: "₹3,799",
  dropPrice: "₹4,499",
  duration: "60–70 minutes",

  concerns: [
    "Oily skin",
    "Congested and enlarged pores",
    "Blackheads and whiteheads",
    "Mild acne and breakouts",
    "Post-inflammatory hyperpigmentation (post-acne marks)",
  ],

  image:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85",
};

const skinGoals = [
  { title: "Hydration", rating: 3 },
  { title: "Brightening", rating: 4 },
  { title: "Even tone", rating: 4 },
  { title: "Clarity", rating: 5 },
  { title: "Texture", rating: 3 },
  { title: "Firmness", rating: 3 },
];

const clearFormula = [
  {
    name: "SALICYLIC ACID",
    subtitle: "Pore exfoliation + oil control",
    description:
      "An oil-soluble beta-hydroxy acid (BHA) that helps exfoliate within the pores, loosen accumulated dead skin cells and reduce visible congestion. Particularly suited to oily and blemish-prone skin, it helps improve the appearance of blackheads, whiteheads and uneven texture.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "AZELAIC ACID",
    subtitle: "Blemish care + even-looking tone",
    description:
      "Known for its anti-inflammatory and antibacterial properties, azelaic acid helps reduce acne-related inflammation, calm redness and improve the appearance of active blemishes. It also helps fade post-acne marks and promote a more even-looking skin tone.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
];

const clearSteps = [
  {
    number: "01",
    title: "Consultation & Skin Analysis",
    whatWeDo:
      "A personalised skin assessment to understand your skin type, oil production, congestion, breakout severity, sensitivity and suitability for treatment.",
    whyItMatters:
      "Helps tailor the facial to your skin's needs, identify contraindications and select appropriate treatment steps for blemish-prone skin.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "Deep Cleansing",
    whatWeDo:
      "Begin with our signature cleansing ritual, using carefully selected professional formulations to remove excess oil, impurities and daily buildup.",
    whyItMatters:
      "Creates a clean, balanced starting point while preparing the skin for targeted pore purification and subsequent treatment steps.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "Pore Purification",
    whatWeDo:
      "Ultrasonic cleansing and gentle aqua micro-suction are combined with careful extraction of accessible blackheads and whiteheads where necessary.",
    whyItMatters:
      "Helps remove accumulated impurities, excess sebum and superficial congestion, leaving pores feeling cleaner and the skin's surface smoother.",
    duration: "10 minutes",
  },
  {
    number: "04",
    title: "Salicylic Infusion",
    whatWeDo:
      "A selected salicylic-based formulation is applied using our precision-controlled jet infusion technology.",
    whyItMatters:
      "Helps address excess oil and visible pore congestion, complementing the facial's focus on skin clarity and a more refined-looking complexion.",
    duration: "5 minutes",
  },
  {
    number: "05",
    title: "Salicylic & Azelaic Peel — Optional Add-On",
    whatWeDo:
      "A targeted exfoliating peel combining salicylic and azelaic acids is applied according to the skin's condition and suitability.",
    whyItMatters:
      "Helps address mild acne, reduce acne-related inflammation, unclog pores and control excess sebum, while improving the appearance of post-acne marks and uneven skin texture.",
    duration: "10 minutes",
  },
  {
    number: "06",
    title: "Facial Massage & LED Therapy",
    whatWeDo:
      "A gentle facial massage uses controlled, relaxing movements while avoiding areas of active inflammation. This is complemented by LED light therapy selected according to the skin's needs.",
    whyItMatters:
      "Massage promotes relaxation without unnecessarily disturbing breakout-prone areas, while selected LED wavelengths provide additional support for blemish-prone skin.",
    duration: "15 minutes",
  },
  {
    number: "07",
    title: "Soothing & Balancing Mask",
    whatWeDo:
      "A soothing mask featuring alpha arbutin, niacinamide and licorice extracts is applied to comfort and replenish the skin.",
    whyItMatters:
      "Helps calm the skin, support its moisture barrier and improve the appearance of uneven tone and post-blemish marks.",
    duration: "10 minutes",
  },
  {
    number: "08",
    title: "Moisturise & Protect",
    whatWeDo:
      "The facial concludes with a suitable moisturiser and broad-spectrum sunscreen.",
    whyItMatters:
      "Helps maintain hydration, support the skin barrier and protect against UV exposure, particularly following exfoliation.",
    duration: "2 minutes",
  },
];

const clearTechnologies = [
  {
    name: "Aqua Purifying Jet",
    what:
      "A professional skincare technology designed for the controlled application of selected topical formulations.",
    how:
      "A specialised jet-delivery system distributes the selected salicylic-based formulation across the treatment area, supporting even application.",
    why:
      "To incorporate a targeted salicylic-based solution into the pore-purifying stages of the facial.",
    benefits:
      "Helps address visible congestion and excess surface oil, leaving the skin looking clearer and feeling refreshed.",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Ultrasonic Skin Scrubber",
    what:
      "A professional cleansing and exfoliation device designed to remove superficial buildup and pore debris.",
    how:
      "High-frequency mechanical vibrations help loosen dead skin cells, excess sebum and accumulated surface impurities.",
    why:
      "To gently address congestion and prepare the skin for subsequent clarifying treatments.",
    benefits:
      "Supports cleaner-looking pores, smoother texture and a refreshed complexion.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Aqua Micro-Suction",
    what:
      "A gentle vacuum-assisted technology designed to remove superficial impurities from congested pores.",
    how:
      "Controlled suction helps lift excess sebum and accumulated debris from the skin's surface.",
    why:
      "To complement ultrasonic cleansing and address visible pore congestion.",
    benefits:
      "Helps refine the appearance of pores and leaves the skin feeling cleaner and smoother.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "LED Light Therapy",
    what:
      "A non-invasive light-based technology that delivers selected wavelengths to the skin.",
    how:
      "Specific wavelengths interact with light-sensitive components in skin cells, producing biological responses that depend on the wavelength and treatment protocol.",
    why:
      "To complement the facial's focus on blemish-prone skin and provide additional skin-conditioning support.",
    benefits:
      "Depending on the wavelength selected, LED therapy may help improve the appearance of blemishes and redness.",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Chemical Peel — Optional Add-On",
    what:
      "A targeted exfoliating treatment using a combination of salicylic and azelaic acids.",
    how:
      "The selected acids help loosen accumulated dead skin cells and support exfoliation, with the formulation and application protocol tailored to the skin's condition.",
    why:
      "To provide additional treatment for visible congestion, excess oil, blemishes and post-acne marks when appropriate.",
    benefits:
      "Helps improve skin clarity, refine uneven-looking texture and reduce the appearance of post-blemish marks over time.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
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

export default function ClearFacialPage() {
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
              The Clear combines targeted pore purification, salicylic acid
              infusion and LED light therapy to address acne, congestion and
              uneven skin texture. Designed for oily and breakout-prone skin,
              it helps refine pores, reduce the appearance of blemishes and
              promote a smoother, clearer-looking complexion. An optional
              exfoliating peel provides additional care for breakouts and
              post-acne marks.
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
        <FacialFormula ingredients={clearFormula} />

        {/* YOUR FACIAL STEP BY STEP */}
        <FacialStepsAndFrequency steps={clearSteps} />

        {/* TECHNOLOGY & TOOLS */}
        <FacialTechnology
          technologies={clearTechnologies}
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
                Mild redness may occur following treatment.
              </p>
            </div>

            {/* Contraindications */}
            <div className="mt-8 border-t border-[#DFE8E0] pt-6">
              <h2 className="mb-3 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                Contraindications
              </h2>
              <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#333333] md:text-[15px]">
                Active skin infections, cold sores, open wounds or known
                allergies to salicylic acid or other treatment ingredients.
              </p>
            </div>

            {/* Frequency */}
            <div className="mt-8 border-t border-[#DFE8E0] pt-6">
              <h2 className="mb-3 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                Frequency
              </h2>
              <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#333333] md:text-[15px]">
                Every 3–4 weeks.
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
