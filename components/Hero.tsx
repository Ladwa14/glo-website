
"use client";

import { useState } from "react";

const slides = [
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2200&q=90",
    alt: "Skincare facial treatment",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=2200&q=90",
    alt: "Skincare and beauty treatment",
  },
  {
    type: "video",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    alt: "GLO skincare video",
  },
];

const Hero = () => {
  const [active, setActive] = useState(0);

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative w-full h-[100svh] min-h-[580px] overflow-hidden bg-[#777777]">

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            active === index
              ? "opacity-100 z-[1]"
              : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          {/* Image Slide */}
          {slide.type === "image" && (
            <img
              src={slide.src}
              alt={slide.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Video Slide */}
          {slide.type === "video" && (
            <video
              src={slide.src}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-[2] bg-black/35 pointer-events-none" />

      {/* Hero Content */}
      <div className="
        absolute inset-0 z-[3]
        flex items-end
        px-[18px]
        pb-[44px]
        md:px-12
        lg:px-[4.4%]
        md:pb-[7%]
        pointer-events-none
      ">

        <div className="w-full max-w-[650px] text-white pointer-events-auto">

          {/* Heading */}
          <h1 className="
            hero-heading
            max-w-[600px]
            text-[24px]
            leading-[1.55]
            font-normal
            md:text-[48px]
            md:leading-normal
          ">
            High-performance treatments,
            made simple.
          </h1>

          {/* Buttons */}
          <div className="
            flex
            flex-row
            gap-[12px]
            mt-[14px]
            md:gap-3
            md:mt-8
          ">

            {/* Book Now */}
            <a
              href="#book"
              className="
                flex-1
                min-w-0
                h-[35px]
                flex items-center justify-center
                bg-[#005C38]
                text-white
                text-[11px]
                font-medium
                text-center
                hover:bg-[#20B45A]
                transition-colors duration-300
                md:flex-none
                md:min-w-[114px]
                md:h-auto
                md:px-7
                md:py-3
                md:text-[13px]
              "
            >
              Book Now
            </a>

            {/* Talk To Our Team */}
            <a
              href="#contact"
              className="
                flex-1
                min-w-0
                h-[35px]
                flex items-center justify-center
                bg-white
                text-black
                text-[11px]
                font-medium
                text-center
                hover:bg-[#eeeeee]
                transition-colors duration-300
                md:flex-none
                md:min-w-[156px]
                md:h-auto
                md:px-7
                md:py-3
                md:text-[13px]
              "
            >
              Talk To Our Team
            </a>

          </div>

        </div>
      </div>

      {/* Navigation Arrows - Desktop Only */}
      <div className="
        hidden
        md:flex
        absolute bottom-10 right-10
        z-10 gap-2
      ">

        {/* Previous */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="
            w-[60px] h-[60px]
            flex items-center justify-center
            bg-white/35 text-white
            hover:bg-white/80 hover:text-black
            transition-all duration-300
          "
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M15 18L9 12L15 6" />
          </svg>
        </button>

        {/* Next */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="
            w-[60px] h-[60px]
            flex items-center justify-center
            bg-white/35 text-white
            hover:bg-white/80 hover:text-black
            transition-all duration-300
          "
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M9 18L15 12L9 6" />
          </svg>
        </button>

      </div>

    </section>
  );
};

export default Hero;
