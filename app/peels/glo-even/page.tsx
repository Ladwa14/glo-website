
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const peelFormula = [
  {
    name: "33% GLYCOLIC ACID",
    subtitle: "Surface exfoliation + texture refinement",
    description:
      "An alpha-hydroxy acid (AHA) that encourages surface exfoliation by loosening accumulated dead skin cells, helping improve the appearance of dullness and uneven skin texture.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
  },
  {
    name: "10% LACTIC ACID",
    subtitle: "Exfoliation + hydration",
    description:
      "An alpha-hydroxy acid (AHA) that helps exfoliate the skin's surface while supporting hydration and softness, leaving the complexion feeling smoother and more supple.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&q=85",
  },
  {
    name: "5% KOJIC ACID",
    subtitle: "Brightening + pigmentation care",
    description:
      "A brightening ingredient that helps reduce the appearance of excess pigmentation by inhibiting tyrosinase activity, an enzyme involved in melanin production.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85",
  },
  {
    name: "3% SALICYLIC ACID",
    subtitle: "Pore exfoliation + clarity",
    description:
      "An oil-soluble beta-hydroxy acid (BHA) that exfoliates within sebum-filled pores, helping reduce congestion and refine uneven skin texture.",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=900&q=85",
  },
  {
    name: "2% ALPHA ARBUTIN",
    subtitle: "Brightening + even-looking skin tone",
    description:
      "A targeted brightening ingredient that helps reduce excess melanin production, improving the appearance of dark spots and uneven skin tone.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
  },
];

const peelSteps = [
  {
    number: "01",
    title: "CONSULTATION & SKIN ANALYSIS",
    whatWeDo:
      "Begin with a detailed skin assessment to understand your pigmentation concerns, skin type, sensitivity and treatment history.",
    whyItMatters:
      "Helps determine suitability for the peel, identify potential contraindications and tailor the treatment to your skin's individual needs.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "DEEP CLEANSING",
    whatWeDo:
      "Gently cleanse the face and neck to remove makeup, excess oil and surface impurities.",
    whyItMatters:
      "Creates a clean, refreshed skin surface for controlled and uniform peel application.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "SKIN PREPARATION",
    whatWeDo:
      "Protect delicate areas around the eyes, nostrils and lips with a suitable barrier ointment, ensuring the skin is thoroughly dry before application.",
    whyItMatters:
      "Helps protect sensitive areas and supports controlled, even distribution of the peel.",
    duration: "2 minutes",
  },
  {
    number: "04",
    title: "PEEL APPLICATION",
    whatWeDo:
      "Carefully apply the multi-acid peel over the designated treatment area using a professional peel applicator.",
    whyItMatters:
      "The combination of exfoliating and brightening ingredients helps loosen accumulated dead skin cells, refine uneven texture and improve the appearance of pigmentation.",
    duration: "5 minutes",
  },
  {
    number: "05",
    title: "NEUTRALISATION",
    whatWeDo:
      "Apply the recommended neutralising solution to stop peel activity, followed by cool-water rinsing where indicated.",
    whyItMatters:
      "Stops further acid action and helps restore skin comfort following controlled exfoliation.",
    duration: "5 minutes",
  },
  {
    number: "06",
    title: "MOISTURISE & PROTECT",
    whatWeDo:
      "Apply a soothing moisturiser followed by broad-spectrum SPF 50 sunscreen.",
    whyItMatters:
      "Replenishes moisture, comforts freshly exfoliated skin and protects against UV exposure that can worsen pigmentation.",
    duration: "2 minutes",
  },
];

const peelTechnologies = [
  {
    name: "MULTI-ACID CHEMICAL RESURFACING",
    what:
      "An advanced corrective chemical peel combining exfoliating AHAs, BHA and targeted brightening actives to address uneven skin tone and visible pigmentation.",
    how:
      "The exfoliating acids help loosen accumulated dead skin cells and refine surface texture, while kojic acid and alpha arbutin target pathways involved in excess pigmentation.",
    why:
      "To address hyperpigmentation, dark spots, uneven skin tone, dullness and rough skin texture through a combination of exfoliating and brightening ingredients.",
    benefits:
      "Helps improve the appearance of pigmentation and uneven texture, revealing a smoother, brighter and more balanced-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=85",
  },
];

const targets = [
  { name: "Hydration", rating: 3.5 },
  { name: "Brightening", rating: 5 },
  { name: "Even tone", rating: 5 },
  { name: "Clarity", rating: 5 },
  { name: "Texture", rating: 4 },
];

export default function GloEvenPeelPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <InnerPageHeader />

      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[100svh] bg-[#777777] md:min-h-[calc(100vh-110px)]">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&q=90"
            alt="GLO EVEN multi-acid resurfacing peel treatment"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />

          <div className="absolute bottom-6 left-6 top-auto z-10 flex items-center gap-2 text-[12px] text-white md:left-8 md:top-7 md:bottom-auto">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/peels">Treatments</a>
            <span>/</span>
            <span>GLO EVEN</span>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-white px-6 py-10 md:px-8 md:py-12 lg:px-12 xl:px-14">
          <p className="mb-5 text-[12px] uppercase tracking-[0.2em] text-[#286B4B]">
            Peel
          </p>

          <h1 className="mb-3 text-[38px] leading-[1.05] tracking-[-0.04em] text-[#202020] md:text-[48px] lg:text-[56px]">
            GLO EVEN
          </h1>

          <p className="mb-6 text-[15px] font-medium tracking-[0.12em] text-[#286B4B] md:text-[17px]">
            EVEN + ILLUMINATE
          </p>

          <p className="mb-8 max-w-[540px] text-[14px] leading-[1.8] text-[#666666] md:text-[15px]">
            Unveil a visibly brighter, more even-toned complexion with an
            advanced multi-acid resurfacing peel designed to target
            pigmentation, refine uneven texture and restore skin luminosity.
          </p>

          <div className="mb-8 grid grid-cols-2 gap-5 border-y border-[#E8E8E8] py-5">
            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                MEMBER
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹4,000
              </p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                DROP-IN
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹4,500
              </p>
            </div>

            <div className="col-span-2">
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                DURATION
              </p>
              <p className="text-[15px] text-[#292929]">30 minutes</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="mb-4 text-[12px] tracking-[0.15em] text-[#222222]">
              SKIN CONCERNS
            </h2>

            <ul className="grid grid-cols-1 gap-y-3 sm:grid-cols-2">
              {[
                "Uneven skin tone",
                "Hyperpigmentation and dark spots",
                "Melasma (subject to dermatologist assessment)",
                "Sun damage and tanning",
                "Post-acne marks",
                "Dull, lacklustre skin",
                "Rough texture and congested pores",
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
            Glo Even combines exfoliating AHAs, BHA and targeted brightening
            actives to address visible pigmentation, uneven skin tone and rough
            texture. This multi-acid peel promotes controlled exfoliation while
            helping improve the appearance of dark spots and accumulated
            surface buildup, revealing a smoother, brighter and more luminous
            complexion.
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
              WHAT THIS PEEL TARGETS
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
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
            POWERED BY ADVANCED ACTIVES
          </p>

          <h2 className="mb-6 text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
            THE FORMULA
          </h2>

          <p className="text-[14px] leading-[1.9] text-[#666666] md:text-[15px]">
            A multi-active combination of exfoliating acids and brightening
            ingredients designed to address uneven pigmentation, surface
            buildup and skin texture.
          </p>
        </div>

        <FacialFormula ingredients={peelFormula} />
      </section>

      {/* STEPS */}
      <section className="py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-[900px] px-6 text-center md:px-12">
          <p className="mb-4 text-[11px] tracking-[0.2em] text-[#286B4B]">
            YOUR TREATMENT JOURNEY
          </p>

          <h2 className="text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
            YOUR PEEL STEP BY STEP
          </h2>
        </div>

        <FacialStepsAndFrequency steps={peelSteps} />
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#F5FBF6] py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-[900px] px-6 text-center md:px-12">
          <p className="mb-4 text-[11px] tracking-[0.2em] text-[#286B4B]">
            ADVANCED TREATMENT METHOD
          </p>

          <h2 className="text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
            TECHNOLOGY & TOOLS
          </h2>
        </div>

        <FacialTechnology
          technologies={peelTechnologies}
          initialActiveIndex={0}
        />
      </section>

      {/* AFTERCARE */}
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
                Mild redness may occur following treatment.
              </p>
            </div>

            <div>
              <h3 className="mb-5 text-[15px] tracking-[0.12em] text-[#286B4B]">
                CONTRAINDICATIONS
              </h3>

              <p className="text-[14px] leading-[1.8] text-[#666666]">
                Active skin infections, open wounds, cold sores, known
                allergies to the peel, recent laser treatments, waxing,
                threading or microneedling, and pregnancy or lactation.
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
