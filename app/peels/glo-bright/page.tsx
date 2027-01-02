
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const peelFormula = [
  {
    name: "20% MANDELIC ACID",
    subtitle: "Gentle exfoliation + skin clarity",
    description:
      "An alpha-hydroxy acid (AHA) with a larger molecular structure that penetrates more gradually. Helps exfoliate accumulated dead skin cells, improve dullness, refine the appearance of pores and promote a more even-looking skin tone.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
  },
  {
    name: "5% THIOGLYCOLIC ACID",
    subtitle: "Targeted pigmentation care",
    description:
      "Helps address iron-related pigmentation, particularly stubborn brown discolouration associated with hemosiderin deposits.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&q=85",
  },
  {
    name: "2.5% PHYTIC ACID",
    subtitle: "Antioxidant support + even tone",
    description:
      "An antioxidant and chelating agent that helps address oxidative stress while supporting a brighter, more even-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85",
  },
];

const peelSteps = [
  {
    number: "01",
    title: "CONSULTATION & SKIN ANALYSIS",
    whatWeDo:
      "Assess your skin type, pigmentation concerns, sensitivity and treatment suitability.",
    whyItMatters:
      "Helps customise the peel according to your individual skin needs and determine an appropriate, targeted treatment approach.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "SKIN CLEANSING",
    whatWeDo:
      "Gently cleanse the face and neck to remove makeup, excess oil and surface impurities.",
    whyItMatters:
      "Creates a clean skin surface for smooth and uniform peel application.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "SKIN PREPARATION",
    whatWeDo:
      "Position you comfortably, secure the treatment towel, apply petroleum jelly around the corners of the eyes, nose and lips, and provide appropriate eye protection.",
    whyItMatters:
      "Helps protect delicate areas and minimise accidental peel contact and irritation.",
    duration: "2 minutes",
  },
  {
    number: "04",
    title: "PEEL APPLICATION",
    whatWeDo:
      "Apply the multi-acid peel evenly over the prescribed areas of the face and neck, avoiding sensitive areas.",
    whyItMatters:
      "The combination of exfoliating and pigmentation-targeting acids helps refine skin texture, improve uneven pigmentation and restore a brighter-looking complexion.",
    duration: "5 minutes",
  },
  {
    number: "05",
    title: "NEUTRALISATION & REMOVAL",
    whatWeDo:
      "Apply the recommended neutraliser and thoroughly remove the peel as directed, using a cool-water spray.",
    whyItMatters:
      "Stops the peel's activity as intended and ensures complete product removal, helping minimise unwanted irritation.",
    duration: "5 minutes",
  },
  {
    number: "06",
    title: "POST-PEEL HYDRATION & PROTECTION",
    whatWeDo:
      "Apply a soothing moisturiser followed by broad-spectrum SPF 50 sunscreen.",
    whyItMatters:
      "Helps restore skin comfort, support the skin barrier and protect freshly treated skin.",
    duration: "2–3 minutes",
  },
];

const peelTechnologies = [
  {
    name: "MULTI-ACID CHEMICAL RESURFACING",
    what:
      "A professional chemical peel combining exfoliating and pigmentation-targeting acids.",
    how:
      "The multi-acid formulation promotes controlled exfoliation of dead skin cells while helping address superficial pigmentation and uneven skin texture.",
    why:
      "To improve the appearance of dark spots, uneven skin tone, dullness and rough texture.",
    benefits:
      "Helps refine skin texture, improve superficial pigmentation and restore radiance to dull, uneven-looking skin for a smoother, clearer and more luminous complexion.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=85",
  },
];

const targets = [
  { name: "Hydration", rating: 3.5 },
  { name: "Brightening", rating: 4 },
  { name: "Even tone", rating: 5 },
  { name: "Clarity", rating: 4.5 },
  { name: "Texture", rating: 4 },
  { name: "Firmness", rating: 3.5 },
];

export default function GloBrightPeelPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <InnerPageHeader />

      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[100svh] bg-[#777777] md:min-h-[calc(100vh-110px)]">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&q=90"
            alt="GLO BRIGHT multi-acid resurfacing peel treatment"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />

          <div className="absolute bottom-6 left-6 top-auto z-10 flex items-center gap-2 text-[12px] text-white md:left-8 md:top-7 md:bottom-auto">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/peels">Treatments</a>
            <span>/</span>
            <span>GLO BRIGHT</span>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-white px-6 py-10 md:px-8 md:py-12 lg:px-12 xl:px-14">
          <p className="mb-5 text-[12px] uppercase tracking-[0.2em] text-[#286B4B]">
            Peel
          </p>

          <h1 className="mb-3 text-[38px] leading-[1.05] tracking-[-0.04em] text-[#202020] md:text-[48px] lg:text-[56px]">
            GLO BRIGHT
          </h1>

          <p className="mb-6 text-[15px] font-medium tracking-[0.12em] text-[#286B4B] md:text-[17px]">
            BRIGHTEN + REFINE
          </p>

          <p className="mb-8 max-w-[540px] text-[14px] leading-[1.8] text-[#666666] md:text-[15px]">
            Reveal a brighter, more even-toned glow with a targeted multi-acid
            peel designed to improve visible pigmentation, refine skin texture
            and restore radiance to dull, uneven-looking skin.
          </p>

          <div className="mb-8 grid grid-cols-2 gap-5 border-y border-[#E8E8E8] py-5">
            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                MEMBER
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹3,200
              </p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                DROP-IN
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹3,500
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
                "Dull and lacklustre skin",
                "Uneven skin tone and tanning",
                "Superficial pigmentation and dark spots",
                "Post-acne marks (PIH)",
                "Mild melasma",
                "Rough skin texture",
                "Congested skin and visible pores",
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
            Glo Bright is a professional multi-acid chemical peel combining
            mandelic acid, thioglycolic acid and phytic acid. Designed to
            address uneven pigmentation, dullness and rough texture, it
            promotes gentle exfoliation while helping improve the appearance
            of dark spots and discolouration, revealing a smoother, brighter
            and more even-looking complexion.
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
                  "Avoid retinol and other active ingredients for 3 days before your appointment.",
                  "Avoid waxing, epilation or other skin procedures before your visit.",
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
                Mild redness may occur following treatment.
              </p>
            </div>

            <div>
              <h3 className="mb-5 text-[15px] tracking-[0.12em] text-[#286B4B]">
                CONTRAINDICATIONS
              </h3>

              <p className="text-[14px] leading-[1.8] text-[#666666]">
                Active skin infections, open wounds, cold sores, known
                allergies to peel ingredients, recent laser treatments,
                waxing, threading or microneedling, and pregnancy or lactation.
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
