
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

type Facial = {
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
      "We begin by understanding your skin, identifying its needs and creating a treatment approach tailored to you.",
  },
  {
    number: "STEP 2",
    title: "Personalised facial treatment",
    description:
      "Enjoy a personalised facial combining targeted treatments, exfoliation, extractions, massage and masks.",
  },
  {
    number: "STEP 3",
    title: "Bespoke treatment plan",
    description:
      "Receive recommendations designed to support your skin goals and maintain your results.",
  },
  {
    number: "STEP 4",
    title: "At-home skincare guidance",
    description:
      "Leave with a simple skincare routine and guidance to keep your skin moving in the right direction.",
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

const facials: Facial[] = [
  {
    title: "The Detox",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    description:
      "A multi-corrective facial that combines targeted skincare treatments to help refresh the skin and address congestion and dullness.",
    memberPrice: "$165",
    dropPrice: "$185",
    concerns: [
      "Congested skin",
      "Excess surface oil",
      "Dull or uneven-looking skin",
    ],
    skinGoals: ["Clarity"],
    href: "/facials/detox",
  },
  {
    title: "The Clear",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    description:
      "A targeted facial designed to support clearer-looking skin and address congestion, uneven texture and visible impurities.",
    memberPrice: "$165",
    dropPrice: "$185",
    concerns: [
      "Congested pores",
      "Uneven skin texture",
      "Dull and tired-looking skin",
    ],
    skinGoals: ["Clarity"],
    href: "/facials/clear",
  },
  {
    title: "The Quench",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85",
    description:
      "An intensive hydration facial designed to replenish moisture, restore suppleness and leave dehydrated skin looking plumper, smoother and refreshed.",
    memberPrice: "₹5,900",
    dropPrice: "₹6,500",
    concerns: [
      "Dehydrated, moisture-depleted skin",
      "Dryness, dullness and lack of radiance",
      "Fine lines accentuated by dehydration",
    ],
    skinGoals: ["Hydration", "Brightening"],
    href: "/facials/quench",
  },
  {
    title: "C-Glo",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=85",
    description:
      "A radiance-boosting facial designed to address dullness, excess oil and uneven-looking skin tone for a smoother, clearer-looking complexion.",
    memberPrice: "₹10,000",
    dropPrice: "₹12,000",
    concerns: [
      "Dull, tired-looking skin",
      "Uneven skin tone",
      "Excess surface oil and congested pores",
    ],
    skinGoals: ["Brightening", "Even tone", "Clarity"],
    href: "/facials/c-glo",
  },
  {
    title: "The Peptide",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85",
    description:
      "An advanced peptide-powered facial designed to soften the appearance of early fine lines, refine texture and restore a smoother, fresher-looking complexion.",
    memberPrice: "₹8,200",
    dropPrice: "₹9,500",
    concerns: [
      "Early fine lines and expression lines",
      "Dull, tired-looking skin",
      "Uneven or rough texture",
      "Dehydration and early signs of ageing",
    ],
    skinGoals: ["Hydration", "Even tone", "Texture", "Firmness"],
    href: "/facials/peptide",
  },
  {
    title: "Salmon DNA",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    description:
      "An advanced PDRN-powered skin treatment designed to support skin renewal, improve elasticity and restore a smoother, healthier-looking complexion.",
    memberPrice: "₹8,500",
    dropPrice: "₹10,000",
    concerns: [
      "Fine lines and early wrinkles",
      "Loss of elasticity and resilience",
      "Uneven skin texture",
      "Dull, tired-looking skin",
    ],
    skinGoals: ["Hydration", "Brightening", "Texture", "Firmness"],
    href: "/facials/salmon-dna",
  },
  {
    title: "The Lift",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    description:
      "An advanced plant-exosome facial designed to support skin renewal, improve the appearance of firmness and restore a smoother, youthful-looking complexion.",
    memberPrice: "₹8,499",
    dropPrice: "₹9,999",
    concerns: [
      "Fine lines and early signs of ageing",
      "Dull, dehydrated skin",
      "Rough, uneven skin texture",
      "Loss of skin suppleness",
    ],
    skinGoals: ["Texture", "Firmness"],
    href: "/facials/lift",
  },
];

export default function FacialsPage() {
  const [activeFilter, setActiveFilter] = useState<
    SkinGoal | "All facials"
  >("All facials");

  const filteredFacials =
    activeFilter === "All facials"
      ? facials
      : facials.filter((facial) =>
          facial.skinGoals.includes(activeFilter)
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
                Treatments designed around what your skin needs.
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
              Every facial begins with a personalised skin analysis and
              includes a tailored mix of exfoliation, extractions,
              massage, masks and targeted treatments, designed around
              what your skin needs. Plus, you’ll leave with a custom
              at-home routine to keep moving towards your skin goals.
            </p>

            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6">
              {/* LEFT IMAGE */}
              <div className="relative min-h-[300px] overflow-hidden bg-[#C8C8C8] md:min-h-[460px]">
                <img
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85"
                  alt="Personalised facial skincare treatment"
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
            {/* SECTION HEADING */}
            <div className="mb-6 border-b border-[#E5EAE5] pb-4">
              <h2 className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#222222]">
                All Facials
              </h2>
            </div>

            {/* SKIN GOAL FILTERS */}
            <div className="mb-8">
              <p className="mb-4 font-[family-name:var(--font-figtree)] text-[14px] font-medium text-[#222222]">
                Explore our facials
              </p>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
                {/* ALL FACIALS FILTER */}
                <button
                  type="button"
                  onClick={() => setActiveFilter("All facials")}
                  aria-pressed={activeFilter === "All facials"}
                  className={`flex min-h-[48px] items-center justify-center border px-3 py-3 font-[family-name:var(--font-figtree)] text-[13px] transition-colors duration-300 md:text-[14px] ${
                    activeFilter === "All facials"
                      ? "border-[#286B4B] bg-[#286B4B] text-white"
                      : "border-[#DDE5DE] bg-[#F5FBF6] text-[#222222] hover:border-[#286B4B]"
                  }`}
                >
                  All Facials
                </button>

                {/* INDIVIDUAL SKIN GOAL FILTERS */}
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
                {filteredFacials.length}{" "}
                {filteredFacials.length === 1 ? "facial" : "facials"}
              </p>
            </div>

            {/* FACIAL TREATMENTS GRID */}
            <div className="grid grid-cols-1 gap-[2px] md:grid-cols-2">
              {filteredFacials.map((treatment) => (
                <div
                  key={treatment.title}
                  className="grid grid-cols-1 items-stretch bg-[#F5FBF6] sm:grid-cols-2"
                >
                  {/* TREATMENT IMAGE */}
                  <div className="relative min-h-[260px] overflow-hidden bg-[#C8C8C8] sm:min-h-[360px]">
                    <img
                      src={treatment.image}
                      alt={treatment.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>

                  {/* TREATMENT DETAILS */}
                  <div className="flex flex-col px-5 py-5 md:px-6 md:py-6">
                    <h3 className="mb-3 font-[family-name:var(--font-figtree)] text-[16px] font-medium leading-snug text-[#222222]">
                      {treatment.title}
                    </h3>

                    <p className="font-[family-name:var(--font-figtree)] text-[12px] leading-[1.5] text-[#333333]">
                      {treatment.description}
                    </p>

                    {/* PRICING */}
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-[#DFE8E0] pb-4 font-[family-name:var(--font-figtree)] text-[13px]">
                      <span className="text-[#28A968]">
                        Member: {treatment.memberPrice}
                      </span>

                      <span className="text-[#777777]">•</span>

                      <span className="text-[#222222]">
                        Drop-in: {treatment.dropPrice}
                      </span>
                    </div>

                    {/* SKIN CONCERNS */}
                    <div className="mt-3">
                      <h4 className="mb-2 font-[family-name:var(--font-figtree)] text-[12px] font-normal text-[#888888]">
                        Skin Concerns
                      </h4>

                      <ul className="list-disc space-y-1 pl-4 font-[family-name:var(--font-figtree)] text-[13px] leading-[1.5] text-[#333333]">
                        {treatment.concerns.map((concern, index) => (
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
                      href={treatment.href}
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

      {/* CONSISTENCY SECTION */}
      <ConsistencySection />

      {/* FOOTER */}
      <Footer />
    </>
  );
}
