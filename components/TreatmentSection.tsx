
const treatments = [
  {
    title: "Hi-Tech Facials",
    description: "Clear · Hydrate · Revitalise",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    link: "#hi-tech-facials",
  },
  {
    title: "Chemical Peels",
    description: "Resurface · Brighten · Renew",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    link: "#chemical-peels",
  },
  {
    title: "Injectables",
    description: "Smooth · Restore · Contour",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",
    link: "#injectables",
  },
  {
    title: "Laser Hair Removal",
    description: "Reduce · Smooth · Maintain",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85",
    link: "#laser-hair-removal",
  },
  {
    title: "Microneedling & MNRF",
    description: "Stimulate · Refine · Firm",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    link: "#microneedling-mnrf",
  },
  {
    title: "Hair Restoration",
    description: "Strengthen · Stimulate · Restore",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    link: "#hair-restoration",
  },
  {
    title: "IV Drips",
    description: "Hydrate · Recover · Recharge",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85",
    link: "#iv-drips",
  },
  {
    title: "Laser Treatments",
    description: "Tone · Pigmentation · Rejuvenation",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",
    link: "#laser-treatments",
  },
];

const TreatmentSection = () => {
  return (
    <section
      id="treatments"
      className="bg-[#F3F7F2] py-10 md:py-16 overflow-hidden"
    >

      {/* Section Header */}
      <div className="px-6 md:px-10 lg:px-12">

        <div className="border-b border-[#D9E2D9] pb-4">

          <h2 className="text-[15px] md:text-[18px] font-medium tracking-wide text-[#252525]">
            EXPLORE BY TREATMENT
          </h2>

        </div>

        <p className="text-[13px] md:text-[14px] leading-relaxed text-[#292929] mt-7 mb-2 max-w-[750px]">
          Explore our curated menu of advanced skincare experiences to transform your everyday.
        </p>

        <a
          href="#all-treatments"
          className="inline-block text-[13px] md:text-[15px] text-[#20A957] hover:text-[#005C38] transition-colors"
        >
          View All
        </a>

      </div>

      {/* Mobile Horizontal Carousel */}
      <div className="
        flex
        gap-[4px]
        overflow-x-auto
        overflow-y-hidden
        mt-7
        pl-6
        pr-6
        snap-x
        snap-mandatory
        [scrollbar-width:none]
        [&::-webkit-scrollbar]:hidden
        md:hidden
      ">

        {treatments.map((treatment, index) => (
          <a
            href={treatment.link}
            key={index}
            className="
              group
              block
              flex-[0_0_91%]
              min-w-0
              snap-start
            "
          >

            {/* Treatment Image */}
            <div className="
              relative
              w-full
              h-[470px]
              overflow-hidden
              bg-[#777777]
            ">

              <img
                src={treatment.image}
                alt={treatment.title}
                loading="lazy"
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              {/* Overlay */}
              <div className="
                absolute
                inset-0
                bg-black/35
                group-hover:bg-black/45
                transition-colors
                duration-500
              " />

              {/* Title */}
              <div className="
                absolute
                inset-0
                flex
                items-center
                justify-center
                px-4
              ">

                <h3 className="
                  text-white
                  text-[15px]
                  font-medium
                  text-center
                ">
                  {treatment.title}
                </h3>

              </div>

            </div>

            {/* Description */}
            <p className="
              text-center
              text-[13px]
              text-[#292929]
              mt-2
              pb-4
            ">
              {treatment.description}
            </p>

          </a>
        ))}

      </div>

      {/* Desktop Grid */}
      <div className="
        hidden
        md:grid
        grid-cols-4
        gap-[3px]
        w-full
        mt-8
      ">

        {treatments.map((treatment, index) => (
          <a
            href={treatment.link}
            key={index}
            className="group block min-w-0"
          >

            {/* Treatment Image */}
            <div className="
              relative
              h-[400px]
              lg:h-[465px]
              overflow-hidden
              bg-[#D9D9D9]
            ">

              <img
                src={treatment.image}
                alt={treatment.title}
                loading="lazy"
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              {/* Overlay */}
              <div className="
                absolute
                inset-0
                bg-black/35
                group-hover:bg-black/45
                transition-colors
                duration-500
              " />

              {/* Title */}
              <div className="
                absolute
                inset-0
                flex
                items-center
                justify-center
                px-3
              ">

                <h3 className="
                  text-white
                  text-[18px]
                  lg:text-[20px]
                  font-medium
                  text-center
                ">
                  {treatment.title}
                </h3>

              </div>

            </div>

            {/* Description */}
            <p className="
              text-center
              text-[13px]
              lg:text-[14px]
              text-[#292929]
              mt-3
              pb-2
            ">
              {treatment.description}
            </p>

          </a>
        ))}

      </div>

    </section>
  );
};

export default TreatmentSection;
