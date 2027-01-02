
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const facial = {
  category: "Facial",
  name: "THE QUENCH",
  subtitle: "DEEP HYDRATION + PLUMPING",

  description:
    "An intensive hydration facial designed to replenish moisture, restore suppleness and leave dehydrated skin looking plumper, smoother and refreshed.",

  memberPrice: "₹5,900",
  dropPrice: "₹6,500",
  duration: "60 minutes",

  concerns: [
    "Dehydrated, moisture-depleted skin",
    "Dryness, dullness and lack of radiance",
    "Fine lines accentuated by dehydration",
  ],

  image:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85",
};

const skinGoals = [
  { title: "Hydration", rating: 4 },
  { title: "Brightening", rating: 4 },
  { title: "Even tone", rating: 4 },
  { title: "Clarity", rating: 5 },
  { title: "Texture", rating: 3 },
  { title: "Firmness", rating: 5 },
];

const quenchFormula = [
  {
    name: "HYALURONIC ACID — 2.5 mg/ml",
    subtitle: "Deep hydration + plumping",
    description:
      "A powerful moisture-binding molecule that helps attract and retain water, improve skin suppleness and soften the appearance of fine lines caused by dehydration.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "ORGANIC SILICON — 2.5%",
    subtitle: "Skin elasticity + resilience",
    description:
      "A skin-conditioning ingredient used in aesthetic formulations to support connective tissue and skin structure, helping promote a smoother, more supple-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
];

const quenchSteps = [
  {
    number: "01",
    title: "Consultation & Skin Analysis",
    whatWeDo:
      "A personalised skin assessment to understand your skin type, hydration levels, sensitivity and individual concerns.",
    whyItMatters:
      "Helps tailor the treatment to your skin's needs, select appropriate formulations and identify any contraindications before proceeding.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "Gentle Deep Cleansing",
    whatWeDo:
      "Begin with our signature gentle cleansing ritual, using carefully selected formulations to remove impurities and daily buildup without compromising the skin's natural moisture balance.",
    whyItMatters:
      "Refreshes and prepares the skin for the hydration-focused treatment steps that follow.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "Selective Pore Cleansing",
    whatWeDo:
      "Gentle steam, ultrasonic cleansing and aqua micro-suction are used to loosen surface buildup and remove accessible blackheads and whiteheads where necessary.",
    whyItMatters:
      "Helps address visible pore congestion and accumulated impurities while maintaining a gentle approach suited to the skin's hydration needs.",
    duration: "15 minutes",
  },
  {
    number: "04",
    title: "Facial Massage & LED Therapy",
    whatWeDo:
      "Our signature facial massage combines slow, flowing movements with LED light therapy selected according to the skin's needs.",
    whyItMatters:
      "Massage promotes relaxation and skin comfort, while selected LED wavelengths complement the facial's hydration-focused experience.",
    duration: "15 minutes",
  },
  {
    number: "05",
    title: "Hyaluronic Acid Microneedling",
    whatWeDo:
      "A selected hyaluronic acid formulation is applied using a precision-controlled microneedling device.",
    whyItMatters:
      "Microneedling creates controlled microchannels in the skin, supporting the application of the selected formulation and stimulating the skin's natural repair response. This step complements the treatment's focus on hydration and smoother-looking skin.",
    duration: "5–7 minutes",
  },
  {
    number: "06",
    title: "Soothing Hydrating Mask",
    whatWeDo:
      "A hydrating mask is applied to replenish moisture and comfort the skin following microneedling.",
    whyItMatters:
      "Helps support moisture retention, soothe temporary sensitivity and leave the skin feeling softer and more supple.",
    duration: "10 minutes",
  },
  {
    number: "07",
    title: "Moisturiser & SPF",
    whatWeDo:
      "The treatment concludes with an appropriate moisturiser and broad-spectrum sunscreen.",
    whyItMatters:
      "Helps reduce moisture loss, support the skin barrier and protect against UV exposure.",
    duration: "2 minutes",
  },
];

const quenchTechnologies = [
  {
    name: "Microneedling Technology",
    what:
      "A minimally invasive skin-rejuvenation technology designed to create controlled microchannels in the skin.",
    how:
      "A motorised pen with a sterile, single-use needle cartridge creates controlled micro-injuries at selected depths, stimulating the skin's natural wound-healing response and supporting collagen remodelling over time.",
    why:
      "To support the application of the selected hyaluronic acid formulation while addressing concerns related to uneven texture and the appearance of fine lines.",
    benefits:
      "May help improve the appearance of uneven skin texture and selected fine lines over a course of planned treatments.",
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
      "To gently address surface congestion and prepare the skin for the hydration-focused stages that follow.",
    benefits:
      "Leaves the skin feeling cleaner, smoother and refreshed.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Aqua Micro-Suction",
    what:
      "A gentle vacuum-assisted technology designed to remove superficial impurities from congested pores.",
    how:
      "Controlled suction helps lift accumulated surface debris and excess sebum from the skin.",
    why:
      "To address visible pore congestion while preparing the skin for subsequent treatment steps.",
    benefits:
      "Helps refine the appearance of pores and leaves the skin feeling cleaner and smoother.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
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

export default function QuenchFacialPage() {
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
              A hydration reset for thirsty skin. THE QUENCH combines
              microneedling with a specialised infusion of hyaluronic acid
              and organic silicon. Designed to boost hydration and support
              skin elasticity, it helps soften dehydration lines and
              restore a smoother, plumper and more supple-looking
              complexion.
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
        <FacialFormula ingredients={quenchFormula} />

        {/* YOUR FACIAL STEP BY STEP */}
        <FacialStepsAndFrequency steps={quenchSteps} />

        {/* TECHNOLOGY & TOOLS */}
        <FacialTechnology
          technologies={quenchTechnologies}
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
                Active skin infections, severe inflammatory acne, open
                wounds or cold sores.
              </p>
            </div>

            {/* Frequency */}
            <div className="mt-8 border-t border-[#DFE8E0] pt-6">
              <h2 className="mb-3 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                Frequency
              </h2>
              <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#333333] md:text-[15px]">
                Every 4–6 weeks.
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
