
"use client";

import { useState } from "react";

type Technology = {
  name: string;
  what: string;
  how: string;
  why: string;
  benefits: string;
  image: string;
};

const defaultTechnologies: Technology[] = [
  {
    name: "Diamond-tip Microdermabrasion",
    what:
      "A non-invasive exfoliation technique that gently removes dead skin cells and surface buildup to reveal smoother-looking skin.",
    how:
      "A diamond-tipped applicator gently exfoliates the skin while controlled suction helps remove dead skin cells and impurities.",
    why:
      "We use this technology to refine skin texture, improve the appearance of pores and support smoother, more radiant-looking skin.",
    benefits:
      "Helps improve uneven texture, dullness and the appearance of fine lines while supporting better skincare absorption.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Lorem Ipsum",
    what: "Technology information will be added here.",
    how: "Details about how this technology works will be added here.",
    why: "The purpose of using this technology will be added here.",
    benefits: "The benefits of this technology will be added here.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Lorem Ipsum",
    what: "Technology information will be added here.",
    how: "Details about how this technology works will be added here.",
    why: "The purpose of using this technology will be added here.",
    benefits: "The benefits of this technology will be added here.",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Electric Gua Sha",
    what:
      "An advanced facial tool combining traditional Gua Sha-inspired techniques with modern technology.",
    how:
      "The device is used with controlled movements across the skin as part of a targeted facial massage.",
    why:
      "It complements the facial experience through a focused massage technique and helps support a refreshed appearance.",
    benefits:
      "Helps support a refreshed-looking complexion and a relaxing facial experience.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "LED Light Therapy",
    what:
      "A light-based skincare technology used as part of a professional facial treatment.",
    how:
      "Specific wavelengths of light are directed towards the skin during a treatment session.",
    why:
      "It can complement a facial routine depending on individual skin goals and treatment protocols.",
    benefits:
      "Supports targeted skincare treatments and an overall facial care routine.",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function FacialTechnology({
  technologies = defaultTechnologies,
  initialActiveIndex = 3,
}: {
  technologies?: Technology[];
  initialActiveIndex?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, Math.min(initialActiveIndex, technologies.length - 1))
  );

  const active = technologies[activeIndex];

  if (!active) return null;

  const details = [
    { label: "What it is", content: active.what },
    { label: "How it works", content: active.how },
    { label: "Why we use it", content: active.why },
    { label: "Benefits", content: active.benefits },
  ];

  return (
    <section className="bg-white px-5 py-9 md:px-9 md:py-16 lg:px-12">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-4 border-b border-[#E5EAE5] pb-3 md:mb-6 md:pb-4">
          <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222] md:text-[12px]">
            Technology & Tools
          </h2>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[1.25fr_0.9fr] md:gap-8 lg:gap-12">

          {/* LEFT CONTENT */}
          <div>

            {/* Technology Tabs */}
            <div className="mb-4 flex flex-col md:mb-5">
              {technologies.map((technology, index) => (
                <button
                  key={`${technology.name}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={activeIndex === index}
                  className={`w-full border-b border-[#E5EAE5] py-2.5 text-left font-[family-name:var(--font-figtree)] text-[14px] transition-colors duration-300 md:py-3 md:text-[21px] ${
                    activeIndex === index
                      ? "border-b-2 border-b-[#222222] text-[#222222]"
                      : "text-[#999999] hover:text-[#444444]"
                  }`}
                >
                  {technology.name}
                </button>
              ))}
            </div>

            {/* Active Technology Details */}
            <div className="space-y-3 md:space-y-3">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="grid grid-cols-[78px_1fr] gap-3 md:grid-cols-[110px_1fr] md:gap-4"
                >
                  <span className="font-[family-name:var(--font-figtree)] text-[12px] text-[#999999] md:text-[15px]">
                    {detail.label}
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.6] text-[#333333] md:text-[15px]">
                    {detail.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative aspect-[1.4/1] overflow-hidden bg-[#C8C8C8] md:aspect-auto md:min-h-[480px]">
            <img
              key={active.image}
              src={active.image}
              alt={active.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
