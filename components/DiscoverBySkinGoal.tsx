
"use client";

import { useRef } from "react";

const skinGoals = [
  {
    title: "Hydration",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    description:
      "Restore moisture, replenish your skin and achieve a naturally hydrated, healthy glow.",
  },
  {
    title: "Brightening",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    description:
      "Bring back your radiance with treatments designed to brighten and refresh your skin.",
  },
  {
    title: "Even Tone",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    description:
      "Improve uneven skin tone and reveal a smoother, more balanced complexion.",
  },
  {
    title: "Clarity",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",
    description:
      "Target congestion and imperfections for clearer, healthier-looking skin.",
  },
];

export default function DiscoverBySkinGoal() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const scrollAmount = sliderRef.current.clientWidth * 0.75;

    sliderRef.current.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#F5FBF6] px-5 py-14 md:px-8 md:py-20 lg:px-11">

      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-6 border-b border-[#DFE8E0] pb-4">
          <h2 className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#222222]">
            Discover by Skin Goal
          </h2>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex gap-[3px] overflow-x-auto scroll-smooth snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >

          {skinGoals.map((goal) => (
            <div
              key={goal.title}
              className="w-[80%] flex-none snap-start md:w-[calc((100%-9px)/4)]"
            >

              {/* Image */}
              <div className="aspect-[1/1] w-full overflow-hidden bg-[#C8C8C8]">
                <img
                  src={goal.image}
                  alt={goal.title + " skincare"}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="pt-3">

                <h3 className="font-[family-name:var(--font-figtree)] text-[16px] font-normal text-[#222222] md:text-[17px]">
                  {goal.title}
                </h3>

                <p className="mt-2 font-[family-name:var(--font-figtree)] text-[11px] leading-[1.5] text-[#444444] md:text-[12px]">
                  {goal.description}
                </p>

                <a
                  href="/book"
                  className="mt-3 inline-flex items-center gap-2 font-[family-name:var(--font-figtree)] text-[11px] text-[#222222] transition-colors hover:text-[#005C38]"
                >
                  Know More
                  <span>→</span>
                </a>

              </div>
            </div>
          ))}

        </div>

        {/* Bottom Navigation */}
        <div className="mt-7 flex items-center justify-between">

          {/* Progress Indicator */}
          <div className="flex items-center gap-1">
            <span className="h-[2px] w-5 bg-[#005C38]" />
            <span className="h-[2px] w-5 bg-[#DDE6DE]" />
            <span className="h-[2px] w-5 bg-[#DDE6DE]" />
            <span className="h-[2px] w-5 bg-[#DDE6DE]" />
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={() => scrollSlider("left")}
              aria-label="Previous skin goals"
              className="flex h-[38px] w-[38px] items-center justify-center border border-[#E2E8E2] bg-white text-[#777777] transition-colors hover:bg-[#005C38] hover:text-white"
            >
              ←
            </button>

            <button
              type="button"
              onClick={() => scrollSlider("right")}
              aria-label="Next skin goals"
              className="flex h-[38px] w-[38px] items-center justify-center bg-[#005C38] text-white transition-colors hover:bg-[#00452B]"
            >
              →
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
