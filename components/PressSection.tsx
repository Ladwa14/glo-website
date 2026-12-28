
const pressItems = [
  {
    title: "TOP RUNNER",
    description: "JUST DROPPED — THE SALMON DNA FACIAL",
    link: "#featured",
  },
  {
    title: "THE GLO EDIT",
    description: "WHAT PDRN ACTUALLY DOES",
    link: "#featured",
  },
  {
    title: "IN FOCUS",
    description: "SKIN REJUVENATION",
    link: "#concerns",
  },
  {
    title: "GLO MORE",
    description: "JOIN THE CLUB",
    link: "#memberships",
  },
];

const PressSection = () => {
  return (
    <section className="w-full bg-white py-12 md:py-16 overflow-hidden">

      <div className="press-marquee-wrapper w-full overflow-hidden">

        <div className="press-marquee flex w-max">

          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="
                flex
                items-center
                shrink-0
                gap-10
                md:gap-16
                lg:gap-20
                px-6
                md:px-10
              "
            >

              {pressItems.map((item, index) => (
                <a
                  href={item.link}
                  key={`${group}-${index}`}
                  tabIndex={group === 1 ? -1 : 0}
                  className="
                    flex
                    flex-col
                    justify-center
                    shrink-0
                    w-[230px]
                    md:w-[280px]
                    lg:w-[320px]
                    min-h-[65px]
                    md:min-h-[85px]
                    text-[#252525]
                  "
                >

                  <span className="text-[11px] md:text-[13px] font-medium tracking-[0.08em]">
                    {item.title}
                  </span>

                  <span className="mt-2 text-[12px] md:text-[14px] text-[#555555] leading-snug">
                    {item.description}
                  </span>

                </a>
              ))}

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default PressSection;
