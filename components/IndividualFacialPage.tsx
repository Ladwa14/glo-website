
import InnerPageHeader from "@/components/InnerPageHeader";
import Footer from "@/components/Footer";
import FacialFormula from "@/components/FacialFormula";
import FacialStepsAndFrequency from "@/components/FacialStepsAndFrequency";
import FacialTechnology from "@/components/FacialTechnology";
import FacialCareInformation from "@/components/FacialCareInformation";
import MoreTreatments from "@/components/MoreTreatments";

const facial = {
  category: "Facial",
  name: "Hydrate + Glow",
  label: "Signature Treatment",
  description:
    "Controlled exfoliation and targeted hydration for smoother, plumper, more radiant skin.",
  memberPrice: "$165",
  dropPrice: "$185",
  duration: "30 minutes",
  concerns: [
    "Fine lines and wrinkles",
    "Loss of firmness, elasticity and facial definition",
    "Uneven texture and enlarged pores",
    "Dehydrated skin",
    "Dull or uneven skin tone",
    "Puffiness",
  ],
  image:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=85",
};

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

            {/* Category and Label */}
            <div className="mb-5 flex items-center justify-between gap-4">

              <div className="flex items-center gap-3 font-[family-name:var(--font-figtree)] text-[11px] text-[#888888]">
                <span>{facial.category}</span>
                <span>•</span>
                <span>Facial Name</span>
              </div>

              <span className="whitespace-nowrap font-[family-name:var(--font-figtree)] text-[10px] uppercase tracking-[0.03em] text-[#005C38]">
                {facial.label}
              </span>

            </div>


            {/* Title */}
            <h1 className="font-[family-name:var(--font-figtree)] text-[30px] font-normal leading-tight tracking-[-0.7px] text-[#222222] md:text-[36px]">
              {facial.name}
            </h1>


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
      Diamond-tip microdermabrasion and targeted hydration work together
      to remove surface buildup, refine texture and replenish the skin —
      leaving it visibly smoother, plumper and more radiant.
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

      {[
        { title: "Hydration", rating: 5 },
        { title: "Brightening", rating: 2 },
        { title: "Even Tone", rating: 2 },
        { title: "Clarity", rating: 2 },
        { title: "Texture", rating: 3 },
        { title: "Firmness", rating: 2 },
      ].map((goal) => (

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

<FacialFormula />

<FacialStepsAndFrequency />

<FacialTechnology />

<FacialCareInformation />

<MoreTreatments />

      </main>

      <Footer />
    </>
  );
}
