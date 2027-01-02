
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const facialFormula = [
  {
    name: "GLUTATHIONE",
    subtitle: "Antioxidant protection + radiance",
    description:
      "A powerful antioxidant that helps protect against oxidative stress and supports a brighter, more refreshed-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
  },
  {
    name: "AMINO ACIDS + VITAMINS",
    subtitle: "Skin nourishment + revitalisation",
    description:
      "Essential nutrients involved in skin maintenance and collagen-related processes, helping support skin vitality and a healthier-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&q=85",
  },
  {
    name: "HYALURONIC ACID",
    subtitle: "Hydration + suppleness",
    description:
      "A moisture-binding molecule that helps replenish hydration, improve skin softness and reduce the appearance of dehydration-related fine lines.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85",
  },
];

const facialSteps = [
  {
    number: "01",
    title: "CONSULTATION & SKIN ANALYSIS",
    whatWeDo:
      "A personalised skin assessment to understand your skin type, concerns, sensitivity and individual treatment goals.",
    whyItMatters:
      "Helps tailor the facial to your skin's needs and identify any contraindications before proceeding.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "DEEP CLEANSING",
    whatWeDo:
      "Begin with our signature cleansing ritual, using carefully selected professional formulations to gently remove impurities, excess oil and daily buildup.",
    whyItMatters:
      "Prepares the skin for exfoliation and the subsequent brightening-focused treatment steps.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "STEAM & PORE CLEANSING",
    whatWeDo:
      "Gentle steam is followed by ultrasonic cleansing using a specialised skin spatula to loosen surface buildup and accumulated impurities.",
    whyItMatters:
      "Helps remove dead skin cells, excess sebum and superficial congestion, leaving the skin feeling cleaner and smoother.",
    duration: "10 minutes",
  },
  {
    number: "04",
    title: "FACIAL MASSAGE & LED THERAPY",
    whatWeDo:
      "Our signature facial massage combines gentle, relaxing movements with LED light therapy selected according to the skin's needs.",
    whyItMatters:
      "Massage promotes relaxation, while selected LED wavelengths complement the treatment's focus on skin rejuvenation and radiance.",
    duration: "15 minutes",
  },
  {
    number: "05",
    title: "BRIGHTENING INFUSION",
    whatWeDo:
      "A selected brightening formulation containing glutathione, essential amino acids and hyaluronic acid is evenly applied using nano-infusion technology.",
    whyItMatters:
      "The specialised nano tips facilitate the application of the brightening complex, supporting hydration, improved radiance and a smoother, more refreshed-looking complexion.",
    duration: "10 minutes",
  },
  {
    number: "06",
    title: "SKIN-REPLENISHING MASK",
    whatWeDo:
      "A replenishing mask is applied to hydrate and soothe the skin following infusion.",
    whyItMatters:
      "Helps restore moisture, support skin comfort and leave the skin feeling soft, supple and refreshed.",
    duration: "10 minutes",
  },
  {
    number: "07",
    title: "MOISTURISE & PROTECT",
    whatWeDo:
      "The treatment concludes with an appropriate moisturiser and broad-spectrum sunscreen.",
    whyItMatters:
      "Helps maintain hydration, support the skin barrier and protect against UV exposure.",
    duration: "2 minutes",
  },
];

const facialTechnologies = [
  {
    name: "NANO INFUSION TECHNOLOGY",
    what:
      "A precision-based skincare technology designed to enhance the application of targeted formulations.",
    how:
      "Specialised nano tips interact with the skin's surface to facilitate more even application and potentially enhance the absorption of selected topical ingredients.",
    why:
      "To incorporate our signature brightening complex containing glutathione, essential amino acids and hyaluronic acid into the treatment.",
    benefits:
      "Supports skin hydration, enhances radiance and promotes a smoother, more refreshed-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=85",
  },
  {
    name: "LED LIGHT THERAPY",
    what:
      "A non-invasive light-based technology that delivers selected wavelengths to the skin.",
    how:
      "Specific wavelengths interact with light-sensitive components in skin cells, producing responses that depend on the wavelength and treatment settings.",
    why:
      "To complement the brightening-focused facial with additional skin-conditioning support.",
    benefits:
      "Depending on the wavelength used, LED therapy may support skin recovery and improve the appearance of redness.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71c9?w=1200&q=85",
  },
];

const targets = [
  { name: "Hydration", rating: 4 },
  { name: "Brightening", rating: 5 },
  { name: "Even tone", rating: 5 },
  { name: "Clarity", rating: 5 },
  { name: "Texture", rating: 3 },
  { name: "Firmness", rating: 3 },
];

export default function CGloInfusionFacialPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <InnerPageHeader />

      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[100svh] bg-[#777777] md:min-h-[calc(100vh-110px)]">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&q=90"
            alt="C-GLO Infusion facial treatment"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />

          <div className="absolute bottom-6 left-6 top-auto z-10 flex items-center gap-2 text-[12px] text-white md:left-8 md:top-7 md:bottom-auto">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/facials">Treatments</a>
            <span>/</span>
            <span>C-GLO (INFUSION)</span>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-white px-6 py-10 md:px-8 md:py-12 lg:px-12 xl:px-14">
          <p className="mb-5 text-[12px] uppercase tracking-[0.2em] text-[#286B4B]">
            Facial
          </p>

          <h1 className="mb-3 text-[38px] leading-[1.05] tracking-[-0.04em] text-[#202020] md:text-[48px] lg:text-[56px]">
            C-GLO (INFUSION)
          </h1>

          <p className="mb-6 text-[15px] font-medium tracking-[0.12em] text-[#286B4B] md:text-[17px]">
            RADIANCE + REVITALISATION
          </p>

          <p className="mb-8 max-w-[540px] text-[14px] leading-[1.8] text-[#666666] md:text-[15px]">
            An advanced nutrient-infusion facial designed to revive dull,
            tired-looking skin, boost hydration and restore a fresh, luminous
            glow.
          </p>

          <div className="mb-8 grid grid-cols-2 gap-5 border-y border-[#E8E8E8] py-5">
            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                MEMBER
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹6,400
              </p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                DROP-IN
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹7,000
              </p>
            </div>

            <div className="col-span-2">
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                DURATION
              </p>
              <p className="text-[15px] text-[#292929]">60–70 minutes</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="mb-4 text-[12px] tracking-[0.15em] text-[#222222]">
              SKIN CONCERNS
            </h2>

            <ul className="grid grid-cols-1 gap-y-3 sm:grid-cols-2">
              {[
                "Dull, tired-looking skin",
                "Uneven-looking skin tone",
                "Dehydration and loss of radiance",
                "Early signs of skin ageing",
                "Skin lacking freshness and vitality",
              ].map((concern) => (
                <li
                  key={concern}
                  className="flex items-start gap-2 pr-3 text-[13px] leading-[1.5] text-[#666666]"
                >
                  <span className="mt-[6px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#25A866]" />
                  {concern}
                </li>
              ))}
            </ul>
          </div>

          <a
            href="/book"
            className="inline-flex w-fit items-center justify-center bg-[#286B4B] px-9 py-4 text-[12px] tracking-[0.15em] text-white transition-colors hover:bg-[#005C38]"
          >
            BOOK NOW
          </a>
        </div>
      </section>

      {/* WHAT IS IT */}
      <section className="bg-[#F5FBF6] px-6 py-16 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto max-w-[1050px] text-center">
          <p className="mb-4 text-[11px] tracking-[0.2em] text-[#286B4B]">
            DISCOVER THE TREATMENT
          </p>

          <h2 className="mb-7 text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
            WHAT IS IT?
          </h2>

          <p className="mx-auto max-w-[850px] text-[14px] leading-[2] text-[#666666] md:text-[16px]">
            Your skin's ultimate glow recharge. C-GLO combines microneedling
            with a Spanish-developed nutrient complex of vitamins, amino acids,
            antioxidants and hyaluronic acid. Designed to replenish hydration
            and revitalise tired-looking skin, it helps improve luminosity,
            smoothness and overall skin quality for a fresher, healthier-looking
            glow.
          </p>
        </div>
      </section>

      {/* TARGETS */}
      <section className="px-6 py-16 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto max-w-[1150px]">
          <div className="mb-12 text-center">
            <p className="mb-4 text-[11px] tracking-[0.2em] text-[#286B4B]">
              TREATMENT BENEFITS
            </p>

            <h2 className="text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
              WHAT THIS FACIAL TARGETS
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {targets.map((goal) => (
              <div key={goal.name} className="text-center">
                <p className="mb-4 text-[13px] text-[#555555]">
                  {goal.name}
                </p>

                <div className="mb-3 flex justify-center gap-[5px]">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                      key={dot}
                      className={`h-[13px] w-[13px] rounded-full border border-[#25B66A] md:h-[10px] md:w-[10px] ${
                        dot <= goal.rating
                          ? "bg-[#25B66A]"
                          : "bg-transparent"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-[12px] text-[#888888]">
                  {goal.rating}/5
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULA */}
      <section className="bg-[#F5FBF6] py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-[900px] px-6 text-center md:px-12">
          <p className="mb-4 text-[11px] tracking-[0.2em] text-[#286B4B]">
            POWERED BY SKIN-REVITALISING ACTIVES
          </p>

          <h2 className="mb-6 text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
            THE FORMULA
          </h2>

          <p className="text-[14px] leading-[1.9] text-[#666666] md:text-[15px]">
            A nutrient-rich blend of skin-revitalising ingredients that work
            together to support hydration, radiance and overall skin quality.
          </p>
        </div>

        <FacialFormula ingredients={facialFormula} />
      </section>

      {/* STEPS */}
      <section className="py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-[900px] px-6 text-center md:px-12">
          <p className="mb-4 text-[11px] tracking-[0.2em] text-[#286B4B]">
            YOUR TREATMENT JOURNEY
          </p>

          <h2 className="text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
            YOUR FACIAL STEP BY STEP
          </h2>
        </div>

        <FacialStepsAndFrequency steps={facialSteps} />
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#F5FBF6] py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-[900px] px-6 text-center md:px-12">
          <p className="mb-4 text-[11px] tracking-[0.2em] text-[#286B4B]">
            ADVANCED TREATMENT METHODS
          </p>

          <h2 className="text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
            TECHNOLOGY & TOOLS
          </h2>
        </div>

        <FacialTechnology
          technologies={facialTechnologies}
          initialActiveIndex={0}
        />
      </section>

      {/* BEFORE YOUR VISIT + AFTERCARE */}
      <section className="px-6 py-16 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-12 text-center">
            <p className="mb-4 text-[11px] tracking-[0.2em] text-[#286B4B]">
              YOUR SKIN AFTER THE TREATMENT
            </p>

            <h2 className="text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
              AFTERCARE & RECOVERY
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <h3 className="mb-5 text-[15px] tracking-[0.12em] text-[#286B4B]">
                BEFORE YOUR VISIT
              </h3>

              <ul className="space-y-4">
                {[
                  "Avoid retinol and other active ingredients for 3 days before treatment.",
                  "Avoid waxing, epilation or other skin procedures before your appointment.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#666666]"
                  >
                    <span className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#25A866]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-[15px] tracking-[0.12em] text-[#286B4B]">
                AFTERCARE
              </h3>

              <ul className="space-y-4">
                {[
                  "Avoid active ingredients and serums for 3 days.",
                  "Avoid makeup for 24 hours.",
                  "Avoid salon treatments for 1 week.",
                  "Avoid swimming for 3 days.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#666666]"
                  >
                    <span className="mt-[7px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#25A866]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-[15px] tracking-[0.12em] text-[#286B4B]">
                DOWNTIME OR SIDE EFFECTS
              </h3>

              <p className="text-[14px] leading-[1.8] text-[#666666]">
                Mild redness may occur for 24–48 hours.
              </p>
            </div>

            <div>
              <h3 className="mb-5 text-[15px] tracking-[0.12em] text-[#286B4B]">
                CONTRAINDICATIONS
              </h3>

              <p className="text-[14px] leading-[1.8] text-[#666666]">
                Active skin infections, open wounds or cold sores.
              </p>
            </div>

            <div>
              <h3 className="mb-5 text-[15px] tracking-[0.12em] text-[#286B4B]">
                FREQUENCY
              </h3>

              <p className="text-[14px] leading-[1.8] text-[#666666]">
                Every 3–4 weeks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <MoreTreatments />

      <Footer />
    </main>
  );
}
