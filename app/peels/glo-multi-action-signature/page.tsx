
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const peelFormula = [
  {
    name: "35% TRICHLOROACETIC ACID (TCA)",
    subtitle: "Exfoliation + skin renewal",
    description:
      "The primary exfoliating component of the formulation, supporting controlled skin resurfacing and renewal to improve the appearance of uneven texture and dullness.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
  },
  {
    name: "LACTOBIONIC ACID",
    subtitle: "Exfoliation + skin conditioning",
    description:
      "An exfoliating acid that complements the formulation's resurfacing action while supporting skin hydration.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&q=85",
  },
  {
    name: "SALICYLIC ACID",
    subtitle: "Pore purification + exfoliation",
    description:
      "An oil-soluble beta-hydroxy acid (BHA) that helps loosen accumulated dead skin cells and address visible pore congestion.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85",
  },
  {
    name: "TARTARIC ACID + CITRIC ACID",
    subtitle: "Surface exfoliation + radiance",
    description:
      "Exfoliating acids that complement the formulation's skin-renewal action, helping improve the appearance of dullness and uneven texture.",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=900&q=85",
  },
  {
    name: "AMINO ACIDS",
    subtitle: "Skin revitalisation + conditioning",
    description:
      "A blend of amino acids included in the formulation to support skin conditioning and overall skin vitality.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
  },
  {
    name: "VITAMINS C + B2",
    subtitle: "Antioxidant support + skin radiance",
    description:
      "Vitamins included in the revitalising complex to support the formulation's antioxidant and skin-conditioning properties.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&q=85",
  },
  {
    name: "GABA",
    subtitle: "Skin revitalisation",
    description:
      "A component of the formulation's revitalising complex, included to support the overall skin-conditioning treatment.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85",
  },
  {
    name: "SQUALANE + ISOPROPYL MYRISTATE",
    subtitle: "Hydration + skin barrier support",
    description:
      "Components of the lipophilic phase that help condition the skin, support moisture retention and maintain the skin's hydro-lipid barrier.",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=900&q=85",
  },
];

const peelSteps = [
  {
    number: "01",
    title: "SKIN CONSULTATION",
    whatWeDo:
      "Begin with a detailed skin assessment to evaluate skin type, texture, pigmentation, acne activity, sensitivity and treatment suitability.",
    whyItMatters:
      "Helps customise the treatment according to individual skin concerns and establish a personalised skin-renewal approach.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "DEEP CLEANSING",
    whatWeDo:
      "Thoroughly cleanse the face, neck and décolleté to remove makeup, sunscreen, excess oil and surface impurities.",
    whyItMatters:
      "Creates a clean treatment surface and prepares the skin for even product application.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "SKIN PREPARATION",
    whatWeDo:
      "Prepare the treatment area, protect delicate areas where appropriate and provide suitable eye protection.",
    whyItMatters:
      "Helps minimise accidental product exposure and supports a controlled treatment experience.",
    duration: "2 minutes",
  },
  {
    number: "04",
    title: "PEEL APPLICATION",
    whatWeDo:
      "Shake the BioRePeel vial thoroughly until both phases are emulsified. Apply the prescribed quantity using professional application techniques and massage evenly over the treatment area.",
    whyItMatters:
      "Combines the exfoliating and conditioning phases to promote skin renewal, refine texture and enhance overall skin quality.",
    duration: "5 minutes",
  },
  {
    number: "05",
    title: "PEEL REMOVAL",
    whatWeDo:
      "Remove the product using water-moistened gauze according to the prescribed procedure.",
    whyItMatters:
      "Ensures appropriate removal of residual product while maintaining skin comfort.",
    duration: "5 minutes",
  },
  {
    number: "06",
    title: "MOISTURISE & PROTECT",
    whatWeDo:
      "Apply a soothing moisturiser followed by broad-spectrum SPF 50+ sunscreen.",
    whyItMatters:
      "Helps replenish hydration, support the skin barrier and protect freshly treated skin from UV exposure.",
    duration: "2 minutes",
  },
];

const peelTechnologies = [
  {
    name: "BIPHASIC CHEMICAL RESURFACING",
    what:
      "An advanced chemical resurfacing technology featuring BioRePeel's patented biphasic formulation, combining exfoliating and lipophilic conditioning phases.",
    how:
      "The hydrophilic phase promotes controlled exfoliation and cellular renewal, while the lipophilic phase helps condition the skin, maintain hydration and support its natural hydro-lipid barrier.",
    why:
      "To address dullness, congestion, uneven texture, superficial pigmentation and visible signs of photo-ageing through a multi-action skin-renewal treatment.",
    benefits:
      "Helps refine skin texture, improve the appearance of fine lines and uneven tone, address congestion and acne-prone skin, and enhance hydration and radiance for a smoother, fresher-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=85",
  },
];

const targets = [
  { name: "Hydration", rating: 4 },
  { name: "Brightening", rating: 5 },
  { name: "Even tone", rating: 5 },
  { name: "Clarity", rating: 5 },
  { name: "Texture", rating: 4 },
];

export default function GloMultiActionSignaturePeelPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <InnerPageHeader />

      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[100svh] bg-[#777777] md:min-h-[calc(100vh-110px)]">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&q=90"
            alt="GLO Multi Action Signature Peel treatment"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />

          <div className="absolute bottom-6 left-6 top-auto z-10 flex items-center gap-2 text-[12px] text-white md:left-8 md:top-7 md:bottom-auto">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/peels">Treatments</a>
            <span>/</span>
            <span>GLO Multi Action Signature Peel</span>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-white px-6 py-10 md:px-8 md:py-12 lg:px-12 xl:px-14">
          <p className="mb-5 text-[12px] uppercase tracking-[0.2em] text-[#286B4B]">
            Peel
          </p>

          <h1 className="mb-3 text-[38px] leading-[1.05] tracking-[-0.04em] text-[#202020] md:text-[48px] lg:text-[56px]">
            GLO MULTI ACTION SIGNATURE PEEL
          </h1>

          <p className="mb-6 text-[15px] font-medium tracking-[0.12em] text-[#286B4B] md:text-[17px]">
            RESURFACE + REVITALISE
          </p>

          <p className="mb-8 max-w-[540px] text-[14px] leading-[1.8] text-[#666666] md:text-[15px]">
            An advanced biphasic resurfacing peel that combines exfoliation,
            skin revitalisation and hydration to refine uneven texture, restore
            radiance and reveal a smoother, fresher and more luminous complexion.
          </p>

          <div className="mb-8 grid grid-cols-2 gap-5 border-y border-[#E8E8E8] py-5">
            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                MEMBER
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹7,200
              </p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                DROP-IN
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹8,000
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
                "Dull, lacklustre skin",
                "Uneven skin tone and pigmentation",
                "Fine lines and early signs of ageing",
                "Acne and post-acne marks",
                "Enlarged-looking pores and congestion",
                "Rough and uneven skin texture",
                "Sun damage and photo-ageing",
                "Dehydrated, tired-looking skin",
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
            Glo Multi Action Signature Peel is an advanced biphasic chemical
            peel powered by BioRePeel's patented technology. Combining
            exfoliating and skin-conditioning phases, it works to renew the
            skin's surface while supporting hydration and overall skin quality.
            Designed to address dullness, congestion, uneven texture and visible
            signs of ageing, it leaves the complexion smoother, fresher and
            more radiant.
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
            POWERED BY ADVANCED ACTIVES
          </p>

          <h2 className="mb-6 text-[30px] tracking-[-0.03em] text-[#222222] md:text-[42px]">
            THE FORMULA
          </h2>

          <p className="text-[14px] leading-[1.9] text-[#666666] md:text-[15px]">
            A 35% TCA-based biphasic formulation combining exfoliating acids,
            revitalising ingredients and a nourishing lipophilic phase to
            support skin renewal, hydration and overall skin vitality.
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
                Every 15 days.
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
