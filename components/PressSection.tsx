
const pressLogos = [
  {
    name: "VOGUE",
    className: "font-serif font-bold tracking-[0.04em]",
  },
  {
    name: "Forbes",
    className: "font-serif font-bold tracking-[-0.04em]",
  },
  {
    name: "ELLE",
    className: "font-serif font-bold tracking-[0.08em]",
  },
  {
    name: "GLAMOUR",
    className: "font-serif font-bold tracking-[0.02em]",
  },
  {
    name: "Harper's BAZAAR",
    className: "font-serif font-bold tracking-[-0.04em]",
  },
];

const PressSection = () => {
  return (
    <section className="w-full overflow-hidden bg-white py-12 md:py-16">
      <div className="w-full overflow-hidden">
        <div className="press-marquee flex w-max items-center">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex shrink-0 items-center gap-14 px-7 md:gap-24 md:px-12 lg:gap-32 lg:px-16"
            >
              {pressLogos.map((logo, index) => (
                <div
                  key={`${group}-${index}`}
                  className="flex h-[65px] shrink-0 items-center justify-center md:h-[85px]"
                >
                  <span
                    className={`${logo.className} whitespace-nowrap text-[25px] text-[#222222] md:text-[34px] lg:text-[40px]`}
                  >
                    {logo.name}
                  </span>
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
