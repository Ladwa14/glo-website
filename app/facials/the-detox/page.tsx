
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import FacialCareInformation from "@/components/FacialCareInformation";
import MoreTreatments from "@/components/MoreTreatments";

const facial = {
  category: "Facial",
  name: "THE DETOX",
  subtitle: "CLEAN + PURIFY",

  description:
    "Deep pore cleansing and targeted hydration designed to remove surface impurities, refine skin texture and reveal a smoother, more radiant-looking complexion.",

  memberPrice: "₹3,000",
  dropPrice: "₹3,500",
  duration: "60–70 minutes",

  concerns: [
    "Dull, tired-looking skin",
    "Clogged and congested pores",
    "Blackheads and whiteheads",
    "Mild dehydration",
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
  { title: "Firmness", rating: 3 },
];


const detoxFormula = [
  {
    name: "GLYCOLIC ACID",
    subtitle: "Exfoliation + skin renewal",
    description:
      "An alpha-hydroxy acid (AHA) that helps loosen accumulated dead skin cells and promote surface exfoliation. It supports smoother-looking skin texture, improved radiance and a more even-looking complexion.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
];



const detoxSteps = [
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
      "Begin with our signature cleansing ritual, using carefully selected professional cleansing and exfoliating formulations to remove makeup, excess oil and surface impurities.",
    whyItMatters:
      "Helps remove daily buildup and accumulated dead skin cells, preparing the skin for the subsequent treatment steps.",
    duration: "5 minutes",
  },
  {
    number: "03",
    title: "Steam & Ultrasonic Cleansing",
    whatWeDo:
      "Gentle steam is followed by ultrasonic cleansing using a specialised skin spatula to loosen surface buildup and address visible pore congestion.",
    whyItMatters:
      "Helps remove accumulated impurities, dead skin cells and accessible blackheads and whiteheads, preparing the skin for further pore purification.",
    duration: "15 minutes",
  },
  {
    number: "04",
    title: "Aqua Micro-Suction",
    whatWeDo:
      "A gentle vacuum-assisted device is used to loosen and lift superficial impurities and accumulated debris from congested pores.",
    whyItMatters:
      "Provides an additional pore-cleansing step, helping refine the skin's surface and leaving it feeling cleaner and smoother.",
    duration: "10 minutes",
  },
  {
    number: "05",
    title: "Glycolic-Based Jet Spray Infusion",
    whatWeDo:
      "A selected glycolic-based serum is applied using a controlled, fine-pressure jet spray system.",
    whyItMatters:
      "Combines glycolic-based skincare with a refreshing spray application to support smoother-looking skin texture, improved radiance and a soft, supple complexion.",
    duration: "5 minutes",
  },
  {
    number: "06",
    title: "Radiofrequency (RF)",
    whatWeDo:
      "Controlled radiofrequency heating is applied using customised settings to support skin tightening.",
    whyItMatters:
      "Helps improve skin firmness and provides an anti-ageing effect for a firmer, more rejuvenated-looking complexion.",
    duration: "10 minutes",
  },
  {
    number: "07",
    title: "Facial Massage & LED Therapy",
    whatWeDo:
      "Our signature facial massage combines gentle, rhythmic movements with LED light therapy selected according to the skin's needs.",
    whyItMatters:
      "Massage promotes relaxation, while selected LED wavelengths provide additional skin-conditioning support and complement the facial's rejuvenating effects.",
    duration: "15 minutes",
  },
  {
    number: "08",
    title: "Soothing Mask & SPF",
    whatWeDo:
      "A calming mask featuring alpha arbutin, niacinamide and licorice extracts is applied, followed by broad-spectrum sunscreen.",
    whyItMatters:
      "Helps comfort and hydrate the skin while supporting a more even-looking complexion. Sunscreen provides essential protection against UV exposure.",
    duration: "10 minutes",
  },
];




const detoxTechnologies = [
  {
    name: "Ultrasonic Skin Spatula",
    what:
      "A professional cleansing and exfoliation tool designed to remove superficial buildup and pore debris.",
    how:
      "High-frequency mechanical vibrations help loosen accumulated dead skin cells, excess sebum and surface impurities.",
    why:
      "To assist with surface cleansing and the removal of accessible pore debris.",
    benefits:
      "Supports cleaner-looking pores and smoother skin texture without aggressive exfoliation.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Aqua Micro-Suction",
    what:
      "A gentle vacuum-assisted technology designed to remove superficial impurities from congested pores.",
    how:
      "Controlled suction helps lift accumulated surface debris and impurities.",
    why:
      "To complement ultrasonic cleansing and provide an additional pore-purifying step.",
    benefits:
      "Leaves the skin feeling cleaner and smoother, creating a refreshed base for subsequent treatment steps.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Aqua Detox Spray",
    what:
      "A professional jet spray technology designed for the targeted application of selected skincare formulations.",
    how:
      "A controlled, fine-pressure spray distributes the selected serum across the treatment area.",
    why:
      "To apply a glycolic-based serum selected according to the skin's condition.",
    benefits:
      "Supports smoother-looking texture, improved radiance and skin that feels soft, supple and refreshed.",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Radiofrequency (RF)",
    what:
      "A non-invasive energy-based technology used to support skin firming and rejuvenation.",
    how:
      "A specialised probe delivers controlled radiofrequency energy, generating heat within targeted tissue.",
    why:
      "To support collagen stimulation and complement the facial's skin-rejuvenating effects.",
    benefits:
      "May help improve the appearance of mild skin laxity and promote firmer-looking skin.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "LED Light Therapy",
    what:
      "A non-invasive light-based technology that delivers selected wavelengths to the skin.",
    how:
      "Specific wavelengths interact with light-sensitive components in skin cells, producing responses that depend on the wavelength and treatment settings.",
    why:
      "To provide additional skin-conditioning support and help calm the appearance of inflammation.",
    benefits:
      "Depending on the wavelength selected, LED therapy may help support skin recovery and improve the appearance of redness.",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=85",
  },
];





export default function IndividualFacialPage() {
  return (
    <>
      <main className="w-full overflow-hidden bg-white">

        {/* SECOND HEADER */}
        <InnerPageHeader />

        {/* INDIVIDUAL FACIAL HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2">

          {/* LEFT IMAGE */}
          <div className="relative min-h-[420px] bg-[#777777] md:min-h-[calc(100vh-110px)]">

            <img
              src={facial.image}
              alt={facial.name + " facial treatment"}
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />

            {/* Breadcrumb */}
            <div className="absolute left-6 top-6 z-10 md:left-8 md:top-7">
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

            {/* Category */}
            <div className="mb-5 flex items-center gap-3 font-[family-name:var(--font-figtree)] text-[11px] text-[#888888]">

              <span>{facial.category}</span>

              <span>•</span>

              <span>{facial.name}</span>

            </div>

            {/* Title */}
            <h1 className="font-[family-name:var(--font-figtree)] text-[30px] font-normal leading-tight tracking-[-0.7px] text-[#222222] md:text-[36px]">
              {facial.name}
            </h1>

            {/* Subtitle */}
            <h2 className="mt-1 font-[family-name:var(--font-figtree)] text-[13px] font-medium uppercase tracking-[0.04em] text-[#286B4B]">
              {facial.subtitle}
            </h2>

            {/* Description */}
            <p className="mt-3 max-w-[580px] font-[family-name:var(--font-figtree)] text-[13px] leading-[1.6] text-[#333333] md:text-[14px]">
              {facial.description}
            </p>

            {/* Pricing */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-[#E8E8E8] pb-6 font-[family-name:var(--font-figtree)] text-[12px]">

              <span className="text-[#25A866]">
                Member: {facial.memberPrice}
              </span>

              <span className="text-[#888888]">•</span>

              <span className="text-[#222222]">
                Drop-in: {facial.dropPrice}
              </span>

            </div>

            {/* Duration */}
            <div className="mt-5 grid grid-cols-[90px_1fr] items-center gap-3 font-[family-name:var(--font-figtree)] text-[12px]">

              <span className="text-[#888888]">
                Duration
              </span>

              <span className="text-[#333333]">
                {facial.duration}
              </span>

            </div>

            {/* Skin Concerns */}
            <div className="mt-5 grid grid-cols-[90px_1fr] gap-3">

              <span className="pt-0.5 font-[family-name:var(--font-figtree)] text-[12px] text-[#888888]">
                Skin Concerns
              </span>

              <ul className="list-disc space-y-1 pl-4 font-[family-name:var(--font-figtree)] text-[12px] leading-[1.45] text-[#333333]">

                {facial.concerns.map((concern) => (
                  <li key={concern}>
                    {concern}
                  </li>
                ))}

              </ul>

            </div>

            {/* Book Now */}
            <div className="mt-6">

              <a
                href="/book"
                className="inline-flex min-w-[135px] items-center justify-center bg-[#286B4B] px-7 py-3 font-[family-name:var(--font-figtree)] text-[12px] text-white transition-colors duration-300 hover:bg-[#005C38]"
              >
                Book Now
              </a>

            </div>

          </div>

        </section>

        {/* WHAT IT IS SECTION */}
        <section className="bg-[#F5FBF6] px-6 py-12 md:px-9 md:py-16 lg:px-12">

          <div className="mx-auto max-w-[1440px]">

            {/* Heading */}
            <div className="mb-5 border-b border-[#DFE8E0] pb-3">
              <h2 className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                What It Is
              </h2>
            </div>

            {/* Description */}
            <p className="max-w-[1100px] font-[family-name:var(--font-figtree)] text-[12px] leading-[1.7] text-[#333333] md:text-[13px]">
              The Detox combines ultrasonic cleansing and aqua micro-suction to remove pore congestion and surface impurities, followed by glycolic-based jet spray infusion to refine texture and improve radiance. Radiofrequency and LED light therapy complete the treatment, supporting skin rejuvenation and leaving the complexion smoother, hydrated and refreshed.
            </p>

          </div>

        </section>

        {/* WHAT THIS FACIAL TARGETS SECTION */}
        <section className="bg-white px-6 py-12 md:px-9 md:py-16 lg:px-12">

          <div className="mx-auto max-w-[1440px]">

            {/* Heading */}
            <div className="mb-6 border-b border-[#E5EAE5] pb-3">
              <h2 className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                What This Facial Targets
              </h2>
            </div>

            {/* Skin Goals */}
            <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">

              {skinGoals.map((goal) => (

                <div
                  key={goal.title}
                  className="flex items-center justify-between gap-2 border-r border-[#E8EDE8] pr-3 last:border-0 sm:pr-4"
                >

                  {/* Goal Name */}
                  <span className="whitespace-nowrap font-[family-name:var(--font-figtree)] text-[11px] text-[#333333] md:text-[12px]">
                    {goal.title}
                  </span>

                  {/* Rating Dots */}
                  <div className="flex shrink-0 items-center gap-[3px]">

                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`h-[7px] w-[7px] rounded-full border ${
                          dot <= goal.rating
                            ? "border-[#25B66A] bg-[#25B66A]"
                            : "border-[#25B66A] bg-transparent"
                        }`}
                      />
                    ))}

                  </div>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* THE FORMULA */}
       <FacialFormula ingredients={detoxFormula} />

{/* YOUR FACIAL STEP BY STEP */}
<FacialStepsAndFrequency steps={detoxSteps} />

        {/* TECHNOLOGY & TOOLS */}
        <FacialTechnology
          technologies={detoxTechnologies}
          initialActiveIndex={0}
        />

{/* BEFORE YOUR VISIT, AFTERCARE, SIDE EFFECTS,
    CONTRAINDICATIONS & FREQUENCY */}
<FacialCareInformation frequency="Every 3–4 weeks" />

        {/* MORE TREATMENTS */}
        <MoreTreatments />

      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
