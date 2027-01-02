
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import MoreTreatments from "@/components/MoreTreatments";

const facial = {
  category: "Facial",
  name: "THE PEPTIDE",
  subtitle: "SMOOTH + REFINE",

  description:
    "An advanced peptide-powered facial designed to soften the appearance of early fine lines, refine texture and restore a smoother, fresher-looking complexion.",

  memberPrice: "₹8,200",
  dropPrice: "₹9,500",
  duration: "60–70 minutes",

  concerns: [
    "Early fine lines and expression lines",
    "Dull, tired-looking skin",
    "Uneven or rough texture",
    "Loss of skin smoothness",
    "Dehydration and early signs of ageing",
  ],

  image:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85",
};

const skinGoals = [
  { title: "Hydration", rating: 5 },
  { title: "Brightening", rating: 4 },
  { title: "Even tone", rating: 5 },
  { title: "Clarity", rating: 4 },
  { title: "Texture", rating: 5 },
  { title: "Firmness", rating: 4 },
];

const peptideFormula = [
  {
    name: "ACETYL HEXAPEPTIDE-8",
    subtitle: "Fine-line smoothing + skin refinement",
    description:
      "A biomimetic peptide used in cosmetic formulations to help soften the appearance of expression-related fine lines and promote smoother-looking skin.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "IDEBENONE",
    subtitle: "Antioxidant protection + radiance",
    description:
      "A potent antioxidant that helps protect against oxidative stress and supports a fresher, more luminous-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "HYALURONIC ACID",
    subtitle: "Hydration + plumping",
    description:
      "Helps attract and retain moisture, improving skin suppleness and reducing the appearance of fine lines associated with dehydration.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
  },
];

const peptideSteps = [
  {
    number: "01",
    title: "Consultation & Skin Analysis",
    whatWeDo:
      "A personalised skin assessment to understand your skin type, concerns, sensitivity and suitability for treatment.",
    whyItMatters:
      "Helps tailor the facial to your skin's needs and identify any contraindications before proceeding.",
    duration: "10 minutes",
  },
  {
    number: "02",
    title: "Deep Cleansing",
    whatWeDo:
      "Begin with our signature cleansing ritual, using carefully selected professional formulations to gently dissolve impurities, excess oil and daily buildup.",
    whyItMatters:
      "Leaves the skin feeling refreshed and refined, preparing it for the rejuvenation-focused treatments that follow.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "Pore Cleansing & Extractions",
    whatWeDo:
      "Ultrasonic cleansing is used to loosen surface buildup, followed by gentle removal of accessible blackheads and comedones where necessary.",
    whyItMatters:
      "Helps address visible pore congestion and accumulated impurities, leaving the skin feeling cleaner and smoother.",
    duration: "10 minutes",
  },
  {
    number: "04",
    title: "Radiofrequency",
    whatWeDo:
      "Controlled radiofrequency energy is delivered to the skin using settings selected according to the treatment area and skin condition.",
    whyItMatters:
      "The controlled thermal response supports skin firming and rejuvenation, helping improve the appearance of early signs of ageing.",
    duration: "10 minutes",
  },
  {
    number: "05",
    title: "Facial Massage & LED Therapy",
    whatWeDo:
      "Our signature facial massage combines gentle upward and outward sculpting movements with LED light therapy selected according to the skin's needs.",
    whyItMatters:
      "Massage promotes relaxation and skin comfort, while selected LED wavelengths complement the treatment's focus on smoother, firmer-looking skin.",
    duration: "15 minutes",
  },
  {
    number: "06",
    title: "Peptide Infusion",
    whatWeDo:
      "A selected peptide formulation is evenly infused using a precision-controlled microneedling device.",
    whyItMatters:
      "The controlled depth supports even application of the peptide formulation, helping improve hydration, skin suppleness and the appearance of uneven texture for a smoother, more rejuvenated-looking complexion.",
    duration: "10 minutes",
  },
  {
    number: "07",
    title: "Soothing Mask",
    whatWeDo:
      "A soothing mask is applied to hydrate and comfort the skin following peptide infusion.",
    whyItMatters:
      "Helps calm temporary sensitivity, replenish moisture and leave the skin feeling softer and refreshed.",
    duration: "10 minutes",
  },
  {
    number: "08",
    title: "Moisturiser & SPF",
    whatWeDo:
      "The treatment concludes with an appropriate moisturiser and broad-spectrum sunscreen.",
    whyItMatters:
      "Helps maintain hydration and protect the skin against UV exposure following treatment.",
    duration: "2 minutes",
  },
];

const peptideTechnologies = [
  {
    name: "Peptide Infusion Pen",
    what:
      "A precision-based skin rejuvenation device designed to enhance the delivery of targeted skincare formulations.",
    how:
      "The device uses controlled needle depths to create microchannels in the skin, facilitating even application of the selected peptide formulation.",
    why:
      "To incorporate the selected peptides into the treatment at a controlled depth, supporting its focus on hydration, skin texture and rejuvenation.",
    benefits:
      "Supports hydration, smoother-looking skin and improvement in the appearance of uneven texture.",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Radiofrequency (RF)",
    what:
      "A non-invasive, energy-based technology used to support skin firming and rejuvenation.",
    how:
      "Radiofrequency energy generates controlled heating within targeted skin tissues using a specialised applicator.",
    why:
      "To support skin firmness and address the appearance of early signs of ageing through a controlled thermal response.",
    benefits:
      "A non-invasive approach to skin firming that may help improve the appearance of skin tightness and overall texture.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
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

export default function PeptideFacialPage() {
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
              A targeted approach to skin rejuvenation. THE PEPTIDE combines
              the infusion of an advanced Spanish peptide formulation
              enriched with hyaluronic acid and antioxidants with
              radiofrequency. Designed to soften the appearance of fine
              lines, enhance hydration and refine texture, it helps skin
              look smoother, fresher and more radiant.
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
        <FacialFormula ingredients={peptideFormula} />

        {/* YOUR FACIAL STEP BY STEP */}
        <FacialStepsAndFrequency steps={peptideSteps} />

        {/* TECHNOLOGY & TOOLS */}
        <FacialTechnology
          technologies={peptideTechnologies}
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
                Active skin infections, open wounds, severe skin irritation
                or known allergies to the treatment formulation.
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
