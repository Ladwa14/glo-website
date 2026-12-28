
"use client";

import { useState } from "react";

const featuredTreatments = [
  {
    title: "Salmon DNA",
    description:
      "An advanced PDRN-powered skin treatment designed to support skin renewal, improve elasticity and restore a smoother, healthier-looking complexion.",
    duration: "60 mins",
    memberPrice: "₹8,500",
    dropPrice: "₹10,000",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "GLO RENEW",
    description:
      "An advanced retinol-based resurfacing peel designed to revive dull, sun-damaged skin, refine uneven texture and reveal a smoother, brighter and more youthful-looking complexion.",
    duration: "30 mins",
    memberPrice: "₹5,000",
    dropPrice: "₹5,500",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "The Peptide",
    description:
      "An advanced peptide-powered facial designed to soften the appearance of early fine lines, refine texture and restore a smoother, fresher-looking complexion.",
    duration: "60 mins",
    memberPrice: "₹8,200",
    dropPrice: "₹9,500",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "C GLO",
    description:
      "A carbon-assisted laser facial designed to address dullness, excess oil and uneven-looking skin tone, revealing a smoother, clearer and more radiant-looking complexion.",
    duration: "60 mins",
    memberPrice: "₹10,000",
    dropPrice: "₹12,000",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "GLO MULTI ACTION SIGNATURE PEEL",
    description:
      "An advanced biphasic resurfacing peel that combines exfoliation, skin revitalisation and hydration to refine uneven texture, restore radiance and reveal a smoother, fresher and more luminous complexion.",
    duration: "30 mins",
    memberPrice: "₹7,200",
    dropPrice: "₹8,000",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=90",
  },
];

const FeaturedSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const getTreatment = (offset: number) => {
    return featuredTreatments[
      (activeIndex + offset) % featuredTreatments.length
    ];
  };

  const active = getTreatment(0);
  const left = getTreatment(1);
  const leftOuter = getTreatment(2);
  const right = getTreatment(3);
  const rightOuter = getTreatment(4);

  const selectTreatment = (title: string) => {
    const index = featuredTreatments.findIndex(
      (treatment) => treatment.title === title
    );

    if (index !== -1) {
      setActiveIndex(index);
    }
  };

  const imageButtonClass =
    "absolute overflow-hidden bg-[#D9D9D9] cursor-pointer group";

  const renderImageButton = (
    treatment: (typeof featuredTreatments)[number],
    className: string
  ) => (
    <button
      type="button"
      onClick={() => selectTreatment(treatment.title)}
      aria-label={`View ${treatment.title}`}
      aria-pressed={active.title === treatment.title}
      className={`${imageButtonClass} ${className}`}
    >
      <img
        src={treatment.image}
        alt={treatment.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
    </button>
  );

  return (
    <section
      id="featured"
      className="bg-[#F3F7F2] pt-10 md:pt-14 pb-12 overflow-hidden"
    >
      {/* Section Heading */}
      <div className="px-6 md:px-10 lg:px-12">
        <div className="border-b border-[#DDE5DD] pb-4">
          <h2 className="text-[15px] md:text-[18px] font-medium tracking-wide text-[#252525]">
            FEATURED AT GLO
          </h2>
        </div>
      </div>

      {/* ================================== */}
      {/* MOBILE LAYERED FEATURED GALLERY */}
      {/* ================================== */}

      <div className="md:hidden mt-4">
        <div className="relative w-full h-[465px]">

          {/* Left Outer Image */}
          {renderImageButton(
            leftOuter,
            "left-0 bottom-0 w-[14%] h-[50%] z-[1]"
          )}

          {/* Left Image */}
          {renderImageButton(
            left,
            "left-[5%] bottom-0 w-[19%] h-[50%] z-[2]"
          )}

          {/* Right Image */}
          {renderImageButton(
            right,
            "right-[5%] bottom-0 w-[19%] h-[50%] z-[2]"
          )}

          {/* Right Outer Image */}
          {renderImageButton(
            rightOuter,
            "right-0 bottom-0 w-[14%] h-[50%] z-[1]"
          )}

          {/* Center Featured Image */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[82%] h-full overflow-hidden z-[3] bg-[#C9C9C9]">
            <img
              src={active.image}
              alt={active.title}
              className="w-full h-full object-cover transition-opacity duration-300"
            />

            {/* Pricing */}
            <div className="absolute top-0 left-0 w-full flex items-center justify-center flex-wrap gap-x-2 gap-y-1 px-1 py-4 text-[10px] text-[#292929] bg-white/75">
              <span>{active.duration}</span>
              <span>•</span>
              <span className="text-[#20A957]">
                Member: {active.memberPrice}
              </span>
              <span>•</span>
              <span>Drop-in: {active.dropPrice}</span>
            </div>
          </div>
        </div>

        {/* Mobile Treatment Details */}
        <div className="px-[10.5%] pt-4 pb-5">
          <h3 className="text-[15px] font-medium text-[#222222]">
            {active.title}
          </h3>

          <p className="mt-2 text-[12px] leading-[1.5] text-[#333333]">
            {active.description}
          </p>
        </div>

        {/* Mobile Treatment Selectors */}
        <div className="flex items-center justify-center gap-2 px-6 pb-4">
          {featuredTreatments.map((treatment, index) => (
            <button
              key={treatment.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Select ${treatment.title}`}
              aria-pressed={activeIndex === index}
              className={`h-[7px] rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-7 bg-[#286B4B]"
                  : "w-[7px] bg-[#B8C5B9]"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ================================== */}
      {/* DESKTOP ORIGINAL ASYMMETRIC GALLERY */}
      {/* ================================== */}

      <div className="hidden md:block relative w-full mt-8 h-[460px] lg:h-[465px]">

        {/* Left Outer Image */}
        {renderImageButton(
          leftOuter,
          "left-0 bottom-0 w-[14.5%] h-[45%] z-[1]"
        )}

        {/* Left Image */}
        {renderImageButton(
          left,
          "left-[14.6%] bottom-0 w-[19.8%] h-[50%] z-[1]"
        )}

        {/* Left Text */}
        <div className="absolute left-6 md:left-[2.2%] top-[25%] z-10 w-[27%] max-w-[330px] pointer-events-none">
          <h3 className="text-[15px] md:text-[16px] font-medium text-[#222222]">
            {active.title}
          </h3>

          <p className="mt-3 text-[12px] md:text-[13px] leading-[1.45] text-[#333333] max-w-full">
            {active.description}
          </p>
        </div>

        {/* Center Featured Image */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[31%] h-full overflow-hidden z-[2] bg-[#C9C9C9]">
          <img
            src={active.image}
            alt={active.title}
            className="w-full h-full object-cover transition-opacity duration-300"
          />
        </div>

        {/* Right Image */}
        {renderImageButton(
          right,
          "right-[14.6%] bottom-0 w-[19.8%] h-[50%] z-[1]"
        )}

        {/* Right Pricing */}
        <div className="absolute right-[2.2%] top-[43%] z-10 text-[12px] md:text-[13px] text-[#222222] flex items-center gap-3 whitespace-nowrap">
          <span>{active.duration}</span>
          <span>•</span>

          <span className="text-[#20A957]">
            Member: {active.memberPrice}
          </span>

          <span>•</span>

          <span>Drop-in: {active.dropPrice}</span>
        </div>

        {/* Right Outer Image */}
        {renderImageButton(
          rightOuter,
          "right-0 bottom-0 w-[14.5%] h-[45%] z-[1]"
        )}
      </div>

      {/* Desktop Treatment Selectors */}
      <div className="hidden md:flex items-center justify-center gap-3 mt-5">
        {featuredTreatments.map((treatment, index) => (
          <button
            key={treatment.title}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Select ${treatment.title}`}
            aria-pressed={activeIndex === index}
            className={`h-[7px] rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-8 bg-[#286B4B]"
                : "w-[7px] bg-[#B8C5B9] hover:bg-[#286B4B]"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedSection;
