
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const peelFormula = [
  {
    name: "18% SALICYLIC ACID",
    subtitle: "Pore purification + oil control",
    description:
      "An oil-soluble beta-hydroxy acid (BHA) that exfoliates within congested pores, helping loosen accumulated dead skin cells, reduce excess oil and improve skin clarity.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
  },
  {
    name: "15% AZELAIC ACID",
    subtitle: "Acne care + pigmentation",
    description:
      "Helps calm acne-prone skin, reduce the appearance of redness and improve post-acne pigmentation for a more even-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&q=85",
  },
  {
    name: "10% MANDELIC ACID",
    subtitle: "Gentle resurfacing + radiance",
    description:
      "An alpha-hydroxy acid (AHA) that gently exfoliates the skin's surface, helping refine uneven texture and restore brightness to dull-looking skin.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85",
  },
];

const peelSteps = [
  {
    number: "01",
    title: "CONSULTATION",
    whatWeDo:
      "Assess skin type, acne activity, sensitivity and pigmentation concerns.",
    whyItMatters:
      "Helps determine treatment suitability and customise the peel to individual skin needs.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "SKIN PREPARATION",
    whatWeDo:
      "Cleanse the face and neck, apply Vaseline around the eyes, lips and nose, and place protective eye shields.",
    whyItMatters:
      "Removes surface impurities while protecting delicate areas from accidental peel exposure.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "PEEL APPLICATION",
    whatWeDo:
      "Apply the triple-acid peel evenly using a precision brush.",
    whyItMatters:
      "Helps exfoliate congested pores, address acne-related blemishes and improve uneven skin tone.",
    duration: "5 minutes",
  },
  {
    number: "04",
    title: "NEUTRALISATION",
    whatWeDo:
      "Apply the prescribed neutraliser and rinse with cool water.",
    whyItMatters:
      "Stops the peel's action according to the manufacturer's instructions and removes residual product.",
    duration: "5 minutes",
  },
  {
    number: "05",
    title: "THE FINAL GLOW",
    whatWeDo:
      "Apply a soothing moisturiser followed by broad-spectrum sunscreen.",
    whyItMatters:
      "Replenishes hydration, supports the skin barrier and protects freshly treated skin.",
    duration: "2 minutes",
  },
];

const peelTechnologies = [
  {
    name: "TRIPLE-ACID CHEMICAL RESURFACING",
    what:
      "A professional chemical peel combining 18% salicylic acid, 15% azelaic acid and 10% mandelic acid.",
    how:
      "The combination of acids exfoliates accumulated dead skin cells, helps unclog pores, control excess oil and improve the appearance of uneven pigmentation.",
    why:
      "To address acne-prone, congested and blemish-prone skin while improving overall clarity and texture.",
    benefits:
      "Helps reduce acne-related congestion, control excess oil, improve the appearance of post-acne marks and reveal smoother, clearer and brighter-looking skin.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=85",
  },
];

const targets = [
  { name: "Hydration", rating: 3.5 },
  { name: "Brightening", rating: 4 },
  { name: "Even tone", rating: 4 },
  { name: "Clarity", rating: 5 },
  { name: "Texture", rating: 4 },
  { name: "Firmness", rating: 3.5 },
];

export default function GloClearPeelPage() {
  return (
    <main className="w-full overflow-hidden bg-white">
      <InnerPageHeader />

      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[100svh] bg-[#777777] md:min-h-[calc(100vh-110px)]">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&q=90"
            alt="GLO CLEAR triple-acid resurfacing peel treatment"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />

          <div className="absolute bottom-6 left-6 top-auto z-10 flex items-center gap-2 text-[12px] text-white md:left-8 md:top-7 md:bottom-auto">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/peels">Treatments</a>
            <span>/</span>
            <span>GLO CLEAR</span>
          </div>
        </div>

        <div className="flex flex-col justify-center bg-white px-6 py-10 md:px-8 md:py-12 lg:px-12 xl:px-14">
          <p className="mb-5 text-[12px] uppercase tracking-[0.2em] text-[#286B4B]">
            Peel
          </p>

          <h1 className="mb-3 text-[38px] leading-[1.05] tracking-[-0.04em] text-[#202020] md:text-[48px] lg:text-[56px]">
            GLO CLEAR
          </h1>

          <p className="mb-6 text-[15px] font-medium tracking-[0.12em] text-[#286B4B] md:text-[17px]">
            REFINE + CLARIFY
          </p>

          <p className="mb-8 max-w-[540px] text-[14px] leading-[1.8] text-[#666666] md:text-[15px]">
            Clear the way for smoother, brighter-looking skin with a triple-acid
            resurfacing peel designed to target acne, decongest pores and fade
            the appearance of post-acne marks. Reveal a clearer, more refined
            complexion with a fresh, luminous glow.
          </p>

          <div className="mb-8 grid grid-cols-2 gap-5 border-y border-[#E8E8E8] py-5">
            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                MEMBER
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹3,600
              </p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.12em] text-[#777777]">
                DROP-IN
              </p>
              <p className="text-[24px] font-medium text-[#25A866]">
                ₹4,000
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
                "Active acne and acne-prone skin",
                "Oily skin and congested pores",
                "Post-acne marks and pigmentation",
                "Uneven skin tone and dullness",
                "Rough texture and enlarged-looking pores",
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
            Glo Clear is a professional triple-acid chemical peel combining
            salicylic, azelaic and mandelic acids. Designed for acne-prone and
            congested skin, it exfoliates accumulated dead skin cells, helps
            reduce excess oil and addresses post-acne pigmentation. The result
            is smoother texture, improved clarity and a brighter, more
            balanced-looking complexion.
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
