
const pressLogos = [
  {
    name: "Vogue",
    image: "/images/vogue.webp",
  },
  {
    name: "Forbes",
    image: "/images/forbes.webp",
  },
  {
    name: "Elle",
    image: "/images/elle.webp",
  },
  {
    name: "Glamour",
    image: "/images/glamour.webp",
  },
  {
    name: "Harper's Bazaar",
    image: "/images/bazaar.webp",
  },
];

const PressSection = () => {
  return (
    <section className="w-full bg-white py-12 md:py-16 overflow-hidden">

      {/* Infinite Logo Marquee */}
      <div className="press-marquee-wrapper w-full overflow-hidden">

        <div className="press-marquee flex w-max">

          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex items-center justify-around shrink-0 gap-16 md:gap-24 lg:gap-28 px-8 md:px-12 lg:px-16"
            >
              {pressLogos.map((logo, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center w-[120px] sm:w-[145px] md:w-[165px] lg:w-[180px] h-[65px] md:h-[85px] shrink-0"
                >
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="max-w-full max-h-full w-auto h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default PressSection;
