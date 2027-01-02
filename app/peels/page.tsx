
"use client";

import { useState } from "react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
// import DiscoverBySkinGoal from "@/components/DiscoverBySkinGoal";
import ConsistencySection from "@/components/ConsistencySection";

type SkinGoal =
  | "Hydration"
  | "Brightening"
  | "Even tone"
  | "Clarity"
  | "Texture"
  | "Firmness";

type Peel = {
  title: string;
  image: string;
  description: string;
  memberPrice: string;
  dropPrice: string;
  concerns: string[];
  skinGoals: SkinGoal[];
  href: string;
};

const journeySteps = [
  {
    number: "STEP 1",
    title: "In Depth Skin Analysis",
    description:
      "We begin by understanding your skin, identifying its needs and assessing whether a peel is suitable for you.",
  },
  {
    number: "STEP 2",
    title: "Personalised Peel Treatment",
    description:
      "Experience a targeted peel treatment selected according to your skin type, concerns and individual needs.",
  },
  {
    number: "STEP 3",
    title: "Post-Treatment Guidance",
    description:
      "Receive guidance on caring for your skin after treatment and supporting your skin goals.",
  },
  {
    number: "STEP 4",
    title: "At-Home Skincare Plan",
    description:
      "Follow a personalised skincare routine designed to support your skin between treatments.",
  },
];

const skinGoals: SkinGoal[] = [
  "Hydration",
  "Brightening",
  "Even tone",
  "Clarity",
  "Texture",
  "Firmness",
];

const peels: Peel[] = [
  {
    title: "GLO RENEW",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    description:
      "An advanced retinol-based resurfacing peel designed to revive dull, sun-damaged skin, refine uneven texture and reveal a smoother, brighter-looking complexion.",
    memberPrice: "₹5,000",
    dropPrice: "₹5,500",
    concerns: [
      "Sun damage and tanning",
      "Uneven skin tone and pigmentation",
      "Dull, lacklustre skin",
      "Fine lines and early signs of ageing",
      "Rough skin texture",
    ],
    skinGoals: ["Brightening", "Even tone", "Texture"],
    href: "/peels/glo-renew",
  },
  {
    title: "GLO MULTI ACTION SIGNATURE PEEL",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    description:
      "An advanced biphasic resurfacing peel that combines exfoliation, skin revitalisation and hydration to refine uneven texture and restore radiance.",
    memberPrice: "₹7,200",
    dropPrice: "₹8,000",
    concerns: [
      "Dull, lacklustre skin",
      "Uneven skin tone and pigmentation",
      "Fine lines and early signs of ageing",
      "Acne and post-acne marks",
      "Rough and uneven skin texture",
    ],
    skinGoals: ["Hydration", "Brightening", "Even tone", "Clarity", "Texture"],
    href: "/peels/glo-multi-action-signature",
  },
  {
    title: "GLO EVEN",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85",
    description:
      "An advanced multi-acid resurfacing peel designed to target pigmentation, refine uneven texture and restore skin luminosity.",
    memberPrice: "₹4,000",
    dropPrice: "₹4,500",
    concerns: [
      "Uneven skin tone",
      "Hyperpigmentation and dark spots",
      "Sun damage and tanning",
      "Post-acne marks",
      "Dull, lacklustre skin",
    ],
    skinGoals: ["Brightening", "Even tone", "Clarity", "Texture"],
    href: "/peels/glo-even",
  },
  {
    title: "GLO CLEAR",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=85",
    description:
      "A triple-acid resurfacing peel designed to target acne, decongest pores and improve the appearance of post-acne marks.",
    memberPrice: "₹3,600",
    dropPrice: "₹4,000",
    concerns: [
      "Active acne and acne-prone skin",
      "Oily skin and congested pores",
      "Post-acne marks and pigmentation",
      "Uneven skin tone and dullness",
      "Rough texture and enlarged-looking pores",
    ],
    skinGoals: ["Brightening", "Even tone", "Clarity", "Texture"],
    href: "/peels/glo-clear",
  },
  {
    title: "GLO BRIGHT",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    description:
      "A targeted multi-acid peel designed to improve visible pigmentation, refine skin texture and restore radiance to dull, uneven-looking skin.",
    memberPrice: "₹3,200",
    dropPrice: "₹3,500",
    concerns: [
      "Dull and lacklustre skin",
      "Uneven skin tone and tanning",
      "Superficial pigmentation and dark spots",
      "Post-acne marks",
      "Rough skin texture",
    ],
    skinGoals: ["Brightening", "Even tone", "Clarity", "Texture"],
    href: "/peels/glo-bright",
  },
];

export default function PeelsPage() {
  const [activeFilter, setActiveFilter] = useState<
    SkinGoal | "All Peels"
  >("All Peels");

  const filteredPeels =
    activeFilter === "All Peels"
      ? peels
      : peels.filter((peel) =>
          peel.skinGoals.includes(activeFilter)
        );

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
          {/* HEADER */}
          <div className="absolute inset-x-0 top-0 z-50">
            <Header />
          </div>

          {/* HERO CONTENT */}
          <div className="relative z-10 mx-auto flex min-h-[430px] max-w-[1440px] items-end px-6 pb-12 pt-36 md:min-h-[560px] md:px-12 md:pb-16 lg:px-16">
            <div className="max-w-[650px]">
              <h1 className="font-[family-name:var(--font-manrope)] text-[32px] font-normal leading-[1.15] tracking-[-1px] text-white md:text-[48px] md:leading-[1.18] lg:text-[54px]">
                Targeted treatments designed around your skin.
              </h1>
            </div>
          </div>
        </section>

        {/* IN YOUR JOURNEY SECTION */}
        <section className="bg-[#F5FBF6] px-6 py-14 md:px-12 md:py-20 lg:px-16">
          <div className="mx-auto max-w-[1440px]">

            <div className="mb-5 flex items-center justify-between border-b border-[#DDE7DE] pb-4">
              <p className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#243B2E]">
                In Your Journey
              </p>
            </div>

            <p className="mb-10 max-w-[1100px] font-[family-name:var(--font-figtree)] text-[13px] leading-[1.7] text-[#343F37] md:mb-12 md:text-[14px]">
              Every peel begins with a personalised skin analysis to
              understand your skin and identify its needs. Your treatment
              is selected according to your skin concerns, followed by
              tailored post-treatment guidance and an at-home skincare
              routine to support your skin goals.
            </p>

            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6">

              {/* LEFT IMAGE */}
              <div className="relative min-h-[300px] overflow-hidden bg-[#C8C8C8] md:min-h-[460px]">
                <img
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85"
                  alt="Personalised skincare peel treatment"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              {/* RIGHT JOURNEY STEPS */}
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

                <div className="mt-12">
                  <p className="max-w-[440px] font-[family-name:var(--font-figtree)] text-[12px] leading-[1.7] text-[#555555]">
                    Every skin is different. Our personalised approach
                    helps ensure your peel treatment is selected around
                    your individual skin needs and goals.
                  </p>

                  <div className="mt-4 h-[2px] w-[65px] bg-[#20B65A]" />
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ALL PEELS SECTION */}
        <section className="bg-white px-5 py-12 md:px-8 md:py-16 lg:px-10">
          <div className="mx-auto max-w-[1440px]">

            {/* SECTION HEADING */}
            <div className="mb-6 border-b border-[#E5EAE5] pb-4">
              <h2 className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                All Peels
              </h2>
            </div>

            {/* SKIN GOAL FILTERS */}
            <div className="mb-8">
              <p className="mb-4 font-[family-name:var(--font-figtree)] text-[14px] font-medium text-[#222222]">
                Explore our peels
              </p>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">

                {/* ALL PEELS FILTER */}
                <button
                  type="button"
                  onClick={() => setActiveFilter("All Peels")}
                  aria-pressed={activeFilter === "All Peels"}
                  className={`flex min-h-[48px] items-center justify-center border px-3 py-3 font-[family-name:var(--font-figtree)] text-[13px] transition-colors duration-300 md:text-[14px] ${
                    activeFilter === "All Peels"
                      ? "border-[#286B4B] bg-[#286B4B] text-white"
                      : "border-[#DDE5DE] bg-[#F5FBF6] text-[#222222] hover:border-[#286B4B]"
                  }`}
                >
                  All Peels
                </button>

                {/* INDIVIDUAL FILTERS */}
                {skinGoals.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setActiveFilter(goal)}
                    aria-pressed={activeFilter === goal}
                    className={`flex min-h-[48px] items-center justify-center border px-3 py-3 font-[family-name:var(--font-figtree)] text-[13px] transition-colors duration-300 md:text-[14px] ${
                      activeFilter === goal
                        ? "border-[#286B4B] bg-[#286B4B] text-white"
                        : "border-[#DDE5DE] bg-[#F5FBF6] text-[#222222] hover:border-[#286B4B]"
                    }`}
                  >
                    {goal}
                  </button>
                ))}

              </div>
            </div>

            {/* FILTER RESULT COUNT */}
            <div className="mb-4">
              <p
                className="font-[family-name:var(--font-figtree)] text-[13px] text-[#555555]"
                aria-live="polite"
              >
                {filteredPeels.length}{" "}
                {filteredPeels.length === 1 ? "peel" : "peels"}
              </p>
            </div>

            {/* PEEL TREATMENTS GRID */}
            <div className="grid grid-cols-1 gap-[2px] md:grid-cols-2">

              {filteredPeels.map((peel) => (
                <div
                  key={peel.title}
                  className="grid grid-cols-1 items-stretch bg-[#F5FBF6] sm:grid-cols-2"
                >

                  {/* PEEL IMAGE */}
                  <div className="relative min-h-[260px] overflow-hidden bg-[#C8C8C8] sm:min-h-[360px]">
                    <img
                      src={peel.image}
                      alt={peel.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>

                  {/* PEEL DETAILS */}
                  <div className="flex flex-col px-5 py-5 md:px-6 md:py-6">

                    <h3 className="mb-3 font-[family-name:var(--font-figtree)] text-[16px] font-medium leading-snug text-[#222222]">
                      {peel.title}
                    </h3>

                    <p className="font-[family-name:var(--font-figtree)] text-[12px] leading-[1.5] text-[#333333]">
                      {peel.description}
                    </p>

                    {/* PRICING */}
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-[#DFE8E0] pb-4 font-[family-name:var(--font-figtree)] text-[13px]">
                      <span className="text-[#28A968]">
                        Member: {peel.memberPrice}
                      </span>

                      <span className="text-[#777777]">•</span>

                      <span className="text-[#222222]">
                        Drop-in: {peel.dropPrice}
                      </span>
                    </div>

                    {/* SKIN CONCERNS */}
                    <div className="mt-3">
                      <h4 className="mb-2 font-[family-name:var(--font-figtree)] text-[12px] font-normal text-[#888888]">
                        Skin Concerns
                      </h4>

                      <ul className="list-disc space-y-1 pl-4 font-[family-name:var(--font-figtree)] text-[13px] leading-[1.5] text-[#333333]">
                        {peel.concerns.map((concern, index) => (
                          <li key={index}>{concern}</li>
                        ))}
                      </ul>
                    </div>

                    {/* BOOK NOW */}
                    <a
                      href="/book"
                      className="mt-4 flex min-h-[34px] items-center justify-center border border-[#E8EDE8] bg-white font-[family-name:var(--font-figtree)] text-[13px] text-[#222222] transition-colors duration-300 hover:bg-[#005C38] hover:text-white"
                    >
                      Book Now
                    </a>

                    {/* KNOW MORE */}
                    <a
                      href={peel.href}
                      className="mt-3 inline-flex items-center gap-2 font-[family-name:var(--font-figtree)] text-[13px] text-[#333333] hover:text-[#25B65A]"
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

      {/* DISCOVER BY SKIN GOAL - TEMPORARILY DISABLED */}
      {/*
      <DiscoverBySkinGoal />
      */}

      {/* CONSISTENCY SECTION + EXPLORE MEMBERSHIPS */}
      <ConsistencySection />

      {/* FOOTER */}
      <Footer />
    </>
  );
}
