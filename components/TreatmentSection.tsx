
const treatments = [
  {
    title: "Hi-Tech Facials",
    description: "Clear · Brighten · Resurface",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    link: "#hi-tech-facials",
  },
  {
    title: "Peels",
    description: "Tone · Pigmentation · Rejuvenation",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    link: "#peels",
  },
  {
    title: "Injectibles",
    description: "Hydrate · Recover · Recharge",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",
    link: "#injectibles",
  },
  {
    title: "IV Drips",
    description: "Restore · Replenish · Revitalise",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85",
    link: "#iv-drips",
  },
];

const TreatmentSection = () => {
  return (
    <section
      id="treatments"
      className="bg-[#F3F7F2] py-12 md:py-16"
    >

      {/* Section Header - With Padding */}
      <div className="px-6 md:px-10 lg:px-12">

        <div className="flex items-center justify-between border-b border-[#D9E2D9] pb-4">

          <h2 className="text-[15px] md:text-[18px] font-medium tracking-wide text-[#252525]">
            EXPLORE BY TREATMENT
          </h2>

          <a
            href="#all-treatments"
            className="text-[14px] md:text-[15px] text-[#20A957] hover:text-[#005C38] transition-colors"
          >
            View All
          </a>

        </div>

        <p className="text-[13px] md:text-[14px] text-[#292929] mt-7 mb-8">
          Explore our curated menu of immersive skincare experiences to transform your everyday.
        </p>

      </div>

      {/* Treatment Cards - Full Width, No Side Padding */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[3px] w-full">

        {treatments.map((treatment, index) => (
          <a
            href={treatment.link}
            key={index}
            className="group block min-w-0"
          >

            {/* Image */}
            <div className="relative h-[260px] sm:h-[340px] md:h-[400px] lg:h-[465px] overflow-hidden bg-[#D9D9D9]">

              <img
                src={treatment.image}
                alt={treatment.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors duration-500" />

              {/* Title */}
              <div className="absolute inset-0 flex items-center justify-center px-3">

                <h3 className="text-white text-[15px] sm:text-[18px] md:text-[20px] font-medium text-center">
                  {treatment.title}
                </h3>

              </div>

            </div>

            {/* Description */}
            <p className="text-center text-[11px] sm:text-[13px] md:text-[14px] text-[#292929] mt-3 pb-2">
              {treatment.description}
            </p>

          </a>
        ))}

      </div>

    </section>
  );
};

export default TreatmentSection;
