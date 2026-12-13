
const steps = [
  {
    number: "01",
    title: "Assess",
    description: "Understand the skin/hair and the goal.",
  },
  {
    number: "02",
    title: "Treat",
    description: "Select the right treatment or combination.",
  },
  {
    number: "03",
    title: "Track",
    description: "Follow progress.",
  },
  {
    number: "04",
    title: "Maintain",
    description: "Build long-term skin and hair health.",
  },
];

const ApproachSection = () => {
  return (
    <section className="w-full">

      {/* =====================================
          THE GLO APPROACH
      ===================================== */}

      <div className="bg-[#F3F7F2] px-6 md:px-10 lg:px-12 py-10 md:py-12">

        {/* Heading */}
        <div className="border-b border-[#DDE5DD] pb-4 mb-7">

          <h2 className="text-[15px] md:text-[17px] font-medium tracking-wide text-[#222222]">
            THE GLO APPROACH
          </h2>

        </div>

        {/* Four Steps */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">

          {steps.map((step) => (
            <div key={step.number}>

              {/* Number and Line */}
              <div className="flex items-center gap-2 mb-4">

                <span className="flex items-center justify-center w-[22px] h-[22px] bg-[#20B653] text-white text-[11px] font-medium shrink-0">
                  {step.number}
                </span>

                <div className="w-full border-t border-dotted border-[#777777]" />

              </div>

              {/* Step Content */}
              <h3 className="text-[16px] md:text-[17px] font-medium text-[#222222]">
                {step.title}
              </h3>

              <p className="text-[11px] md:text-[12px] text-[#333333] mt-2 leading-relaxed">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>


      {/* =====================================
          FEATURED BANNERS
      ===================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[3px]">

        {/* GLO MORE */}
        <div className="relative min-h-[420px] md:min-h-[480px] overflow-hidden bg-[#777777]">

          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1400&q=90"
            alt="GLO membership"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Content */}
          <div className="relative z-10 px-6 md:px-8 lg:px-10 pt-12 md:pt-14 text-white max-w-[480px]">

            <h3 className="text-[28px] md:text-[32px] font-normal tracking-[-0.03em]">
              Glo More
            </h3>

            <p className="text-[12px] leading-[1.5] mt-4 max-w-[390px]">
              Glo membership gives members preferred access & pricing across the treatment menu.
            </p>

            <a
              href="#memberships"
              className="inline-flex items-center justify-center mt-8 px-6 py-3 bg-white text-[#222222] text-[12px] font-medium hover:bg-[#20B653] hover:text-white transition-colors duration-300"
            >
              Explore Membership
            </a>

          </div>

        </div>


        {/* MEET OUR EXPERTS */}
        <div className="relative min-h-[420px] md:min-h-[480px] overflow-hidden bg-[#777777]">

          {/* Content */}
          <div className="relative z-10 px-6 md:px-8 lg:px-10 pt-12 md:pt-14 text-white max-w-[500px]">

            <h3 className="text-[28px] md:text-[32px] font-normal tracking-[-0.03em]">
              Meet Our Experts
            </h3>

            <p className="text-[12px] leading-[1.5] mt-4 max-w-[390px]">
              Our certified practitioners bring a precise, full-face approach to every injectable treatment. They, alongside our Skin Educators, are the people behind your results.
            </p>

            <a
              href="#experts"
              className="inline-flex items-center justify-center mt-8 px-6 py-3 bg-white text-[#222222] text-[12px] font-medium hover:bg-[#20B653] hover:text-white transition-colors duration-300"
            >
              Learn More
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ApproachSection;
