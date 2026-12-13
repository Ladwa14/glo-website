
const concerns = [
  {
    concern: "Acne & Breakouts",
    result: "Clearer-Looking Skin",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85",
    link: "#acne-breakouts",
  },
  {
    concern: "Pigmentation & Dark Spots",
    result: "Brighter, More Even Skin",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1000&q=85",
    link: "#pigmentation",
  },
  {
    concern: "Dullness & Uneven Tone",
    result: "Hydrated, Plumper Skin",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85",
    link: "#dullness",
  },
  {
    concern: "Pores + Texture",
    result: "Smoother, Refined Skin",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=1000&q=85",
    link: "#pores-texture",
  },
];

const ConcernOutcomeSection = () => {
  return (
    <section
      id="concerns"
      className="bg-white py-12 md:py-16"
    >

      {/* Section Heading */}
      <div className="px-6 md:px-10 lg:px-12">

        <div className="border-b border-[#E5E5E5] pb-4">
          <h2 className="text-[15px] md:text-[18px] font-medium tracking-wide text-[#252525]">
            CONCERN AND OUTCOME
          </h2>
        </div>

      </div>

      {/* Static Full-Width Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[3px] w-full mt-7">

        {concerns.map((item, index) => (
          <a
            href={item.link}
            key={index}
            className="group relative block min-w-0 h-[350px] sm:h-[400px] md:h-[465px] overflow-hidden bg-[#777]"
          >

            {/* Background Image */}
            <img
              src={item.image}
              alt={item.concern}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/15 to-transparent" />

            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 w-full px-3 sm:px-5 pb-5 md:pb-7 pt-12 text-white">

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
                <span className="text-[21px] md:text-[23px] font-light shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>

              </div>

              {/* Divider */}
              <div className="border-t border-white/20 my-3 md:my-4" />

              {/* Result */}
              <div className="flex flex-col gap-1.5">

                <span className="text-[10px] md:text-[11px] tracking-wide text-white/80">
                  RESULT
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
