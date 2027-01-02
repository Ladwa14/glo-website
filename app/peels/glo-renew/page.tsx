
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const peel = {
  category: "Peel",
  name: "GLO RENEW",
  subtitle: "REVIVE + REFINE",

  description:
    "An advanced retinol-based resurfacing peel designed to revive dull, sun-damaged skin, refine uneven texture and reveal a smoother, brighter and more youthful-looking complexion.",

  memberPrice: "₹5,000",
  dropPrice: "₹5,500",
  duration: "30 minutes",

  concerns: [
    "Sun damage and tanning",
    "Uneven skin tone and pigmentation",
    "Dull, lacklustre skin",
    "Fine lines and early signs of ageing",
    "Rough skin texture",
    "Post-acne marks and superficial scars",
    "Photo-ageing and loss of radiance",
  ],

  image:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85",
};

const peelGoals = [
  { title: "Hydration", rating: 3.5 },
  { title: "Brightening", rating: 5 },
  { title: "Even tone", rating: 5 },
  { title: "Clarity", rating: 5 },
  { title: "Texture", rating: 5 },
];

const gloRenewFormula = [
  {
    name: "VITAMIN A (RETINOL)",
    subtitle: "Skin renewal + anti-ageing",
    description:
      "Promotes epidermal cell turnover, helping improve the appearance of fine lines, uneven texture and visible signs of photo-ageing.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "LACTIC ACID",
    subtitle: "Exfoliation + skin softness",
    description:
      "An alpha-hydroxy acid (AHA) that helps remove accumulated dead skin cells, supporting smoother texture and a brighter-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "SALICYLIC ACID",
    subtitle: "Pore exfoliation + skin clarity",
    description:
      "An oil-soluble beta-hydroxy acid (BHA) that helps loosen accumulated dead skin cells and address pore congestion.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "ARBUTIN",
    subtitle: "Pigmentation + even-looking tone",
    description:
      "A brightening ingredient that helps improve the appearance of dark spots and uneven skin tone.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "KOJIC ACID",
    subtitle: "Brightening + pigmentation care",
    description:
      "Helps reduce the appearance of excess pigmentation by targeting melanin production pathways.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "PHYTIC ACID",
    subtitle: "Exfoliation + antioxidant support",
    description:
      "An ingredient with antioxidant properties that complements the formulation's exfoliating and brightening effects.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "EMBLICA EXTRACT",
    subtitle: "Antioxidant support + radiance",
    description:
      "A botanical extract known for its antioxidant properties, helping support the skin against oxidative stress associated with visible ageing.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
];

const peelSteps = [
  {
    number: "01",
    title: "Skin Consultation",
    whatWeDo:
      "Begin with a detailed skin assessment to evaluate pigmentation, photo-ageing, skin texture, sensitivity and treatment suitability.",
    whyItMatters:
      "Helps customise the peel approach according to individual skin concerns and establish a personalised renewal plan.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "Deep Cleansing",
    whatWeDo:
      "Gently cleanse the face to remove makeup, sunscreen, excess oil and surface impurities.",
    whyItMatters:
      "Prepares the skin for uniform product application and an effective resurfacing treatment.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "Skin Preparation",
    whatWeDo:
      "Prepare the treatment area, protect delicate areas around the eyes, lips and nose with an appropriate skin protectant, and provide suitable eye protection.",
    whyItMatters:
      "Helps minimise accidental product exposure to sensitive areas and supports controlled application.",
    duration: "2 minutes",
  },
  {
    number: "04",
    title: "Peel Application",
    whatWeDo:
      "Apply the INNO-EXFO peel evenly using the prescribed professional application technique.",
    whyItMatters:
      "Allows the active ingredients to support skin renewal while addressing pigmentation and visible signs of photo-ageing.",
    duration: "5 minutes",
  },
  {
    number: "05",
    title: "Peel Removal",
    whatWeDo:
      "Remove the peel according to the prescribed wipe-off instructions and complete the cleansing procedure as directed.",
    whyItMatters:
      "Ensures appropriate product removal while maintaining the integrity of the prescribed treatment protocol.",
    duration: "5 minutes",
  },
  {
    number: "06",
    title: "Moisturise & Protect",
    whatWeDo:
      "Apply a nourishing moisturiser followed by broad-spectrum SPF 50+ sunscreen.",
    whyItMatters:
      "Supports hydration, helps maintain the skin barrier and protects freshly treated skin against UV exposure.",
    duration: "2 minutes",
  },
];

const peelTechnologies = [
  {
    name: "Retinol-Based Chemical Resurfacing",
    what:
      "A professional skin-renewal peel combining retinol, exfoliating acids, brightening agents and antioxidants.",
    how:
      "Retinol and exfoliating acids promote epidermal cell turnover, while brightening ingredients help improve the appearance of uneven pigmentation. Antioxidant components provide additional support against visible signs of photo-ageing.",
    why:
      "To address dullness, uneven skin tone, superficial pigmentation, rough texture and early signs of ageing.",
    benefits:
      "Helps improve the appearance of pigmentation and dark spots, refine uneven texture, soften the appearance of fine lines and enhance overall skin radiance for a fresher, more youthful-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85",
  },
];

const careInformation = [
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

export default function GloRenewPeelPage() {
  return (
    <>
      <main className="w-full overflow-hidden bg-white">
        {/* SECOND HEADER */}
        <InnerPageHeader />

        {/* INDIVIDUAL PEEL HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2">
          {/* LEFT IMAGE */}
          <div className="relative min-h-[100svh] bg-[#777777] md:min-h-[calc(100vh-110px)]">
            <img
              src={peel.image}
              alt={peel.name + " chemical peel treatment"}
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
                <a href="/peels" className="hover:underline">
                  Treatments
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col justify-center bg-white px-6 py-10 md:px-8 lg:px-12 xl:px-14 md:py-12">
            <div className="mb-5 flex items-center gap-3 font-[family-name:var(--font-figtree)] text-[13px] text-[#888888]">
              <span>{peel.category}</span>
              <span>•</span>
              <span>{peel.name}</span>
            </div>

            <h1 className="font-[family-name:var(--font-figtree)] text-[30px] font-normal leading-tight tracking-[-0.7px] text-[#222222] md:text-[36px]">
              {peel.name}
            </h1>

            <h2 className="mt-1 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#286B4B]">
              {peel.subtitle}
            </h2>

            <p className="mt-3 max-w-[580px] font-[family-name:var(--font-figtree)] text-[13px] leading-[1.6] text-[#333333] md:text-[15px]">
              {peel.description}
            </p>

            {/* Pricing */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-[#E8E8E8] pb-6 font-[family-name:var(--font-figtree)] text-[12px]">
              <span className="text-[#25A866] text-[15px]">
                Member: {peel.memberPrice}
              </span>
              <span className="text-[#888888] text-[15px]">•</span>
              <span className="text-[#222222] text-[15px]">
                Drop-in: {peel.dropPrice}
              </span>
            </div>

            {/* Duration */}
            <div className="mt-5 grid grid-cols-[90px_1fr] items-center gap-3 font-[family-name:var(--font-figtree)] text-[12px]">
              <span className="text-[#888888] text-[15px]">
                Duration
              </span>
              <span className="text-[#333333] text-[15px]">
                {peel.duration}
              </span>
            </div>

            {/* Skin Concerns */}
            <div className="mt-5 grid grid-cols-[90px_1fr] gap-3">
              <span className="pt-0.5 font-[family-name:var(--font-figtree)] text-[15px] text-[#888888]">
                Skin Concerns
              </span>

              <ul className="list-disc space-y-1 pl-4 font-[family-name:var(--font-figtree)] text-[15px] leading-[1.45] text-[#333333]">
                {peel.concerns.map((concern) => (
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

        {/* WHAT IS IT */}
        <section className="bg-[#F5FBF6] px-6 py-12 md:px-9 md:py-16 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-5 border-b border-[#DFE8E0] pb-3">
              <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                What Is It?
              </h2>
            </div>

            <p className="max-w-[1100px] font-[family-name:var(--font-figtree)] text-[12px] leading-[1.7] text-[#333333] md:text-[15px]">
              Glo Renew is a professional retinol-based yellow peel using
              INNO-EXFO, a multi-active formulation combining exfoliating
              acids, brightening ingredients and antioxidants. Designed to
              address pigmentation, rough texture and visible signs of
              photo-ageing, it promotes skin renewal and helps reveal a
              smoother, brighter and more youthful-looking complexion.
            </p>
          </div>
        </section>

        {/* WHAT THIS PEEL TARGETS */}
        <section className="bg-white px-6 py-10 md:px-9 md:py-16 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-4 border-b border-[#E5EAE5] pb-3 md:mb-6 md:pb-3">
              <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                What This Peel Targets
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-0 sm:grid-cols-3 sm:gap-y-5 lg:grid-cols-5">
              {peelGoals.map((goal) => (
                <div
                  key={goal.title}
                  className="flex items-center justify-between border-b border-[#E8EDE8] py-4 last:border-0 sm:justify-between sm:border-r sm:border-b-0 sm:py-0 sm:pr-3 sm:last:border-0 lg:pr-4"
                >
                  <span className="font-[family-name:var(--font-figtree)] text-[15px] text-[#333333]">
                    {goal.title}
                  </span>

                  <div className="flex shrink-0 items-center gap-[4px]">
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`h-[13px] w-[13px] rounded-full border border-[#25B66A] md:h-[7px] md:w-[7px] ${
                          dot <= Math.floor(goal.rating)
                            ? "bg-[#25B66A]"
                            : dot === Math.ceil(goal.rating) &&
                                goal.rating % 1 !== 0
                              ? "bg-gradient-to-r from-[#25B66A] from-50% to-transparent to-50%"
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
        <FacialFormula ingredients={gloRenewFormula} />

        {/* YOUR PEEL STEP BY STEP */}
        <FacialStepsAndFrequency steps={peelSteps} />

        {/* TECHNOLOGY & TOOLS */}
        <FacialTechnology
          technologies={peelTechnologies}
          initialActiveIndex={0}
        />

        {/* AFTERCARE */}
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
                Active skin infections, open wounds, cold sores, known
                allergies to the peel, recent laser treatments, waxing,
                threading or microneedling, and pregnancy or lactation.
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
