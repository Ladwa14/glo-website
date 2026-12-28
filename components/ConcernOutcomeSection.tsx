
const concerns = [
  {
    concern: "Acne & Breakouts",
    result: "Clearer, Healthier-Looking Skin",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85",
    link: "#acne-breakouts",
  },
  {
    concern: "Pigmentation & Dark Spots",
    result: "Brighter, More Even-Toned Skin",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1000&q=85",
    link: "#pigmentation",
  },
  {
    concern: "Dullness & Loss of Radiance",
    result: "Hydrated, Radiant Skin",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85",
    link: "#dullness-radiance",
  },
  {
    concern: "Ageing, Fine Lines & Wrinkles",
    result: "Smoother, Firmer-Looking Skin",
    image:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=1000&q=85",
    link: "#ageing-wrinkles",
  },
  {
    concern: "Enlarged Pores & Uneven Texture",
    result: "Refined Pores, Smoother Texture",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85",
    link: "#pores-texture",
  },
  {
    concern: "Hair Loss & Thinning",
    result: "Fuller, Denser-Looking Hair",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    link: "#hair-loss",
  },
  {
    concern: "Dark Circles",
    result: "Brighter, More Rested-Looking Eyes",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1000&q=85",
    link: "#dark-circles",
  },
  {
    concern: "Tanning",
    result: "Restored Radiance, More Even Skin Tone",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85",
    link: "#tanning",
  },
];

const ConcernOutcomeSection = () => {
  return (
    <section
      id="concerns"
      className="bg-white py-10 md:py-16 overflow-hidden"
    >

      {/* Section Heading */}
      <div className="px-6 md:px-10 lg:px-12">

        <div className="border-b border-[#E5E5E5] pb-4">

          <h2 className="text-[15px] md:text-[18px] font-medium tracking-wide text-[#252525]">
            EXPLORE BY CONCERN
          </h2>

        </div>

      </div>

      {/* Mobile Horizontal Carousel */}
      <div
        className="
          flex
          gap-[3px]
          overflow-x-auto
          overflow-y-hidden
          mt-4
          px-[30px]
          snap-x
          snap-mandatory
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
          md:hidden
        "
      >

        {concerns.map((item, index) => (
          <a
            href={item.link}
            key={index}
            className="
              group
              relative
              block
              flex-[0_0_100%]
              min-w-0
              h-[310px]
              overflow-hidden
              bg-[#777]
              snap-start
            "
          >

            {/* Background Image */}
            <img
              src={item.image}
              alt={item.concern}
              loading="lazy"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            {/* Gradient Overlay */}
            <div className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/95
              via-black/15
              to-transparent
            " />

            {/* Bottom Content */}
            <div className="
              absolute
              bottom-0
              left-0
              w-full
              px-3
              pb-5
              pt-10
              text-white
            ">

              {/* Concern */}
              <div className="flex items-center justify-between gap-2">

                <div className="flex flex-col gap-1.5 min-w-0">

                  <span className="text-[10px] tracking-wide text-white/80">
                    CONCERN
                  </span>

                  <h3 className="text-[14px] font-medium leading-snug">
                    {item.concern}
                  </h3>

                </div>

                {/* Arrow */}
                <span className="
                  text-[21px]
                  font-light
                  shrink-0
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                ">
                  ↗
                </span>

              </div>

              {/* Divider */}
              <div className="border-t border-white/25 my-3" />

              {/* Outcome */}
              <div className="flex flex-col gap-1.5">

                <span className="text-[10px] tracking-wide text-white/80">
                  OUTCOME
                </span>

                <p className="text-[14px] font-medium leading-snug">
                  {item.result}
                </p>

              </div>

            </div>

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
        mt-7
      ">

        {concerns.map((item, index) => (
          <a
            href={item.link}
            key={index}
            className="
              group
              relative
              block
              min-w-0
              h-[400px]
              lg:h-[465px]
              overflow-hidden
              bg-[#777]
            "
          >

            {/* Background Image */}
            <img
              src={item.image}
              alt={item.concern}
              loading="lazy"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            {/* Gradient Overlay */}
            <div className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/95
              via-black/15
              to-transparent
            " />

            {/* Bottom Content */}
            <div className="
              absolute
              bottom-0
              left-0
              w-full
              px-3
              sm:px-5
              pb-5
              md:pb-7
              pt-12
              text-white
            ">

              {/* Concern */}
              <div className="flex items-center justify-between gap-2">

                <div className="flex flex-col gap-1.5 min-w-0">

                  <span className="text-[10px] md:text-[11px] tracking-wide text-white/80">
                    CONCERN
                  </span>

                  <h3 className="text-[14px] md:text-[18px] font-medium leading-snug">
                    {item.concern}
                  </h3>

                </div>

                {/* Arrow */}
                <span className="
                  text-[21px]
                  md:text-[23px]
                  font-light
                  shrink-0
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                ">
                  ↗
                </span>

              </div>

              {/* Divider */}
              <div className="border-t border-white/20 my-3 md:my-4" />

              {/* Outcome */}
              <div className="flex flex-col gap-1.5">

                <span className="text-[10px] md:text-[11px] tracking-wide text-white/80">
                  OUTCOME
                </span>

                <p className="text-[14px] md:text-[18px] font-medium leading-snug">
                  {item.result}
                </p>

              </div>

            </div>

          </a>
        ))}

      </div>

    </section>
  );
};

export default ConcernOutcomeSection;
