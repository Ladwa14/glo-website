
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DiscoverBySkinGoal from "@/components/DiscoverBySkinGoal";
import ConsistencySection from "@/components/ConsistencySection";

const journeySteps = [
  {
    number: "STEP 1",
    title: "In Depth Skin Analysis",
    description:
      "We begin by understanding your skin, identifying its needs and creating a treatment approach tailored to you.",
  },
  {
    number: "STEP 2",
    title: "Custom Facial Treatment",
    description:
      "Enjoy a personalised facial combining targeted treatments, exfoliation, extractions, massage and masks.",
  },
  {
    number: "STEP 3",
    title: "Personalised Skincare Plan",
    description:
      "Receive recommendations designed to support your skin goals and maintain your results.",
  },
  {
    number: "STEP 4",
    title: "At-Home Guidance",
    description:
      "Leave with a simple skincare routine and guidance to keep your skin moving in the right direction.",
  },
];

export default function FacialsPage() {
  return (
    <>
      <main className="w-full overflow-hidden bg-[#F5FBF6]">

        {/* HERO SECTION */}
      <section
  className="relative min-h-[430px] bg-cover bg-center md:min-h-[560px]"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?auto=format&fit=crop&w=1200&q=85')",
  }}
>

          {/* Homepage Header */}
          <div className="absolute inset-x-0 top-0 z-50">
            <Header />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 mx-auto flex min-h-[430px] max-w-[1440px] items-end px-6 pb-12 pt-36 md:min-h-[560px] md:px-12 md:pb-16 lg:px-16">

            <div className="max-w-[650px]">
              <h1 className="font-[family-name:var(--font-manrope)] text-[32px] font-normal leading-[1.15] tracking-[-1px] text-white md:text-[48px] md:leading-[1.18] lg:text-[54px]">
                Treatments designed around what your skin needs.
              </h1>
            </div>

          </div>
        </section>


        {/* IN YOUR JOURNEY SECTION */}
        <section className="bg-[#F5FBF6] px-6 py-14 md:px-12 md:py-20 lg:px-16">

          <div className="mx-auto max-w-[1440px]">

            {/* Section Heading */}
            <div className="mb-5 flex items-center justify-between border-b border-[#DDE7DE] pb-4">
              <p className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#243B2E]">
                In Your Journey
              </p>
            </div>

            {/* Intro Description */}
            <p className="mb-10 max-w-[1100px] font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#343F37] md:mb-12 md:text-[14px]">
              Every facial begins with a personalised skin analysis and
              includes a tailored mix of exfoliation, extractions, massage,
              masks and targeted treatments, designed around what your skin
              needs. Plus, you’ll leave with a custom at-home routine to keep
              moving towards your skin goals.
            </p>


            {/* Journey Content */}
            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6">

              {/* Left Image */}
              <div className="relative min-h-[300px] overflow-hidden bg-[#C8C8C8] md:min-h-[460px]">
                <img
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85"
                  alt="Personalised facial skincare treatment"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>


              {/* Right Journey Steps */}
              <div className="flex flex-col justify-between bg-white px-6 py-8 md:px-10 md:py-10">

                <div className="space-y-4 md:space-y-5">

                  {journeySteps.map((step, index) => (
                    <div key={step.number}>
                      <p
                        className={`font-[family-name:var(--font-figtree)] text-[14px] leading-[1.5] md:text-[16px] ${
                          index === 0
                            ? "font-medium text-[#222222]"
                            : "font-normal text-[#888888]"
                        }`}
                      >
                        {step.number}: {step.title}
                      </p>
                    </div>
                  ))}

                </div>


                {/* Bottom Description */}
                <div className="mt-12">

                  <p className="max-w-[440px] font-[family-name:var(--font-figtree)] text-[12px] leading-[1.7] text-[#555555]">
                    Your skin deserves a treatment that works with its
                    individual needs. Our personalised approach ensures
                    every step of your facial experience is designed
                    around you.
                  </p>

                  <div className="mt-4 h-[2px] w-[65px] bg-[#20B65A]" />

                </div>

              </div>

            </div>

          </div>

        </section>



{/* ALL FACIALS SECTION */}

<section className="bg-white px-5 py-12 md:px-8 md:py-16 lg:px-10">

  <div className="mx-auto max-w-[1440px]">

    {/* Section Heading */}
    <div className="mb-5 border-b border-[#E5EAE5] pb-4">
      <h2 className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#222222]">
        All Facials
      </h2>
    </div>

    {/* Facial Treatments Grid */}
    <div className="grid grid-cols-1 gap-[2px] md:grid-cols-2">

      {[
        {
          title: "The Detox/ Hydrafacial",
          image:
            "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
          description:
            "A multi-corrective facial that combines the replenishing hydration and radiance of Hydrate + Glow with the contouring and clarifying benefits of Sculpt + Clear in a single 30-minute treatment.",
          memberPrice: "$165",
          dropPrice: "$185",
          concerns: [
            "Fine lines and wrinkles",
            "Loss of firmness, elasticity and facial definition",
            "Uneven texture and enlarged pores",
            "Dehydrated skin",
            "Dull or uneven skin tone",
            "Puffiness",
          ],
        },
        {
          title: "The Clear",
          image:
            "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
          description:
            "A multi-corrective facial that combines the replenishing hydration and radiance of Hydrate + Glow with the contouring and clarifying benefits of Sculpt + Clear in a single 30-minute treatment.",
          memberPrice: "$165",
          dropPrice: "$185",
          concerns: [
            "Fine lines and wrinkles",
            "Loss of firmness, elasticity and facial definition",
            "Uneven texture and enlarged pores",
            "Dehydrated skin",
            "Dull or uneven skin tone",
            "Puffiness",
          ],
        },
        {
          title: "The Quench/ Korean Glass Skin",
          image:
            "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85",
          description:
            "A multi-corrective facial that combines the replenishing hydration and radiance of Hydrate + Glow with the contouring and clarifying benefits of Sculpt + Clear in a single 30-minute treatment.",
          memberPrice: "$165",
          dropPrice: "$185",
          concerns: [
            "Fine lines and wrinkles",
            "Loss of firmness, elasticity and facial definition",
            "Uneven texture and enlarged pores",
            "Dehydrated skin",
            "Dull or uneven skin tone",
            "Puffiness",
          ],
        },
        {
          title: "C-GIO/ Date Ready",
          image:
            "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=85",
          description:
            "A multi-corrective facial that combines the replenishing hydration and radiance of Hydrate + Glow with the contouring and clarifying benefits of Sculpt + Clear in a single 30-minute treatment.",
          memberPrice: "$165",
          dropPrice: "$185",
          concerns: [
            "Fine lines and wrinkles",
            "Loss of firmness, elasticity and facial definition",
            "Uneven texture and enlarged pores",
            "Dehydrated skin",
            "Dull or uneven skin tone",
            "Puffiness",
          ],
        },

        {
  title: "The Peptide",
  image:
    "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85",
  description:
    "A multi-corrective facial that combines the replenishing hydration and radiance of Hydrate + Glow with the contouring and clarifying benefits of Sculpt + Clear in a single 30-minute treatment.",
  memberPrice: "$165",
  dropPrice: "$185",
  concerns: [
    "Fine lines and wrinkles",
    "Loss of firmness, elasticity and facial definition",
    "Uneven texture and enlarged pores",
    "Dehydrated skin",
    "Dull or uneven skin tone",
    "Puffiness",
  ],
},
{
  title: "Salmon DNA",
  image:
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
  description:
    "A multi-corrective facial that combines the replenishing hydration and radiance of Hydrate + Glow with the contouring and clarifying benefits of Sculpt + Clear in a single 30-minute treatment.",
  memberPrice: "$165",
  dropPrice: "$185",
  concerns: [
    "Fine lines and wrinkles",
    "Loss of firmness, elasticity and facial definition",
    "Uneven texture and enlarged pores",
    "Dehydrated skin",
    "Dull or uneven skin tone",
    "Puffiness",
  ],
},
{
  title: "The Lift",
  image:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
  description:
    "A multi-corrective facial that combines the replenishing hydration and radiance of Hydrate + Glow with the contouring and clarifying benefits of Sculpt + Clear in a single 30-minute treatment.",
  memberPrice: "$165",
  dropPrice: "$185",
  concerns: [
    "Fine lines and wrinkles",
    "Loss of firmness, elasticity and facial definition",
    "Uneven texture and enlarged pores",
    "Dehydrated skin",
    "Dull or uneven skin tone",
    "Puffiness",
  ],
},

      ].map((treatment, index) => (

        <div
          key={index}
          className="grid grid-cols-1 items-stretch bg-[#F5FBF6] sm:grid-cols-2"
        >

          {/* Treatment Image */}
          <div className="relative min-h-[260px] overflow-hidden bg-[#C8C8C8] sm:min-h-[360px]">
            <img
              src={treatment.image}
              alt={treatment.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Treatment Details */}
          <div className="flex flex-col px-5 py-5 md:px-6 md:py-6">

            <h3 className="mb-3 font-[family-name:var(--font-figtree)] text-[16px] font-medium leading-snug text-[#222222]">
              {treatment.title}
            </h3>

            <p className="font-[family-name:var(--font-figtree)] text-[12px] leading-[1.5] text-[#333333]">
              {treatment.description}
            </p>

            {/* Pricing */}
            <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-[#DFE8E0] pb-4 font-[family-name:var(--font-figtree)] text-[11px]">
              <span className="text-[#28A968]">
                Member: {treatment.memberPrice}
              </span>
              <span className="text-[#777777]">•</span>
              <span className="text-[#222222]">
                Drop-in: {treatment.dropPrice}
              </span>
            </div>

            {/* Skin Concerns */}
            <div className="mt-3">
              <h4 className="mb-2 font-[family-name:var(--font-figtree)] text-[12px] font-normal text-[#888888]">
                Skin Concerns
              </h4>

              <ul className="list-disc space-y-1 pl-4 font-[family-name:var(--font-figtree)] text-[11px] leading-[1.5] text-[#333333]">
                {treatment.concerns.map((concern, i) => (
                  <li key={i}>{concern}</li>
                ))}
              </ul>
            </div>

            {/* Book Now */}
            <a
              href="/book"
              className="mt-4 flex min-h-[34px] items-center justify-center border border-[#E8EDE8] bg-white font-[family-name:var(--font-figtree)] text-[11px] text-[#222222] transition-colors duration-300 hover:bg-[#005C38] hover:text-white"
            >
              Book Now
            </a>

            {/* Know More */}
            <a
              href="/facials/hydrate-glow"
              className="mt-3 inline-flex items-center gap-2 font-[family-name:var(--font-figtree)] text-[11px] text-[#333333] hover:text-[#25B65A]"
            >
              Know More
              <span>→</span>
            </a>

          </div>
        </div>

      ))}

    </div>

  </div>

</section>


      </main>

      <DiscoverBySkinGoal />

      <ConsistencySection />

      <Footer />
    </>
  );
}
