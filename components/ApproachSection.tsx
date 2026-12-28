
const steps = [
  {
    number: "01",
    title: "Assess",
    description:
      "Understand your skin or hair, identify underlying concerns and define treatment goals.",
  },
  {
    number: "02",
    title: "Treat",
    description:
      "Select targeted treatments or a combination of therapies based on your individual needs.",
  },
  {
    number: "03",
    title: "Track",
    description:
      "Monitor progress, evaluate outcomes and refine your treatment plan as needed.",
  },
  {
    number: "04",
    title: "Maintain",
    description:
      "Preserve results through ongoing care and support long-term skin and hair health.",
  },
];

const ApproachSection = () => {
  return (
    <section className="w-full">

      {/* =====================================
          THE GLO APPROACH
      ===================================== */}

      <div className="
        bg-[#F3F7F2]
        px-6
        md:px-10
        lg:px-12
        py-10
        md:py-12
      ">

        {/* Heading */}
        <div className="
          border-b
          border-[#DDE5DD]
          pb-4
          mb-6
          md:mb-7
        ">

          <h2 className="
            text-[15px]
            md:text-[17px]
            font-medium
            tracking-wide
            text-[#222222]
          ">
            THE GLO APPROACH
          </h2>

        </div>

        {/* Four Steps */}
        <div className="
          grid
          grid-cols-1
          md:grid-cols-4
          gap-5
          md:gap-x-6
          md:gap-y-8
        ">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="
                relative
                flex
                items-start
                gap-3
                md:block
              "
            >

              {/* Number and Connector */}
              <div className="
                relative
                flex
                flex-col
                items-center
                shrink-0
                md:flex-row
                md:items-center
                md:gap-2
                md:mb-4
              ">

                {/* Number */}
                <span className="
                  flex
                  items-center
                  justify-center
                  w-[22px]
                  h-[22px]
                  bg-[#20B653]
                  text-white
                  text-[11px]
                  font-medium
                  shrink-0
                ">
                  {step.number}
                </span>

                {/* Mobile Vertical Connector */}
                {index !== steps.length - 1 && (
                  <div className="
                    md:hidden
                    absolute
                    top-[25px]
                    left-1/2
                    -translate-x-1/2
                    h-[34px]
                    border-l
                    border-dotted
                    border-[#AAB6AA]
                  " />
                )}

                {/* Desktop Horizontal Connector */}
                <div className="
                  hidden
                  md:block
                  w-full
                  border-t
                  border-dotted
                  border-[#777777]
                " />

              </div>

              {/* Step Content */}
              <div className="min-w-0">

                <h3 className="
                  text-[14px]
                  md:text-[16px]
                  font-medium
                  text-[#222222]
                ">
                  {step.title}
                </h3>

                <p className="
                  text-[11px]
                  md:text-[12px]
                  text-[#333333]
                  mt-1.5
                  leading-relaxed
                  max-w-[260px]
                ">
                  {step.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>


      {/* =====================================
          FEATURED BANNERS
      ===================================== */}

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-[3px]
      ">

        {/* =====================================
            GLO MORE
        ===================================== */}

        <div className="
          relative
          h-[230px]
          md:h-[420px]
          lg:h-[480px]
          overflow-hidden
          bg-[#777777]
        ">

          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1400&q=90"
            alt="GLO membership"
            loading="lazy"
            className="
              absolute
              inset-0
              w-full
              h-full
              object-cover
            "
          />

          {/* Dark Overlay */}
          <div className="
            absolute
            inset-0
            bg-black/40
          " />

          {/* Content */}
          <div className="
            absolute
            inset-0
            z-10
            flex
            flex-col
            justify-end
            px-5
            pb-5
            md:px-8
            lg:px-10
            md:pb-10
            text-white
          ">

            <h3 className="
              text-[23px]
              md:text-[28px]
              lg:text-[32px]
              font-normal
              tracking-[-0.03em]
            ">
              Glo More
            </h3>

            <p className="
              text-[11px]
              md:text-[12px]
              leading-[1.5]
              mt-2
              max-w-[390px]
            ">
              Become a glo member and benefit from preferred pricing
              and exclusive access across our range of science-led
              treatments.
            </p>

            <a
              href="#memberships"
              className="
                inline-flex
                items-center
                justify-center
                w-fit
                mt-4
                px-5
                py-2.5
                bg-white
                text-[#222222]
                text-[11px]
                font-medium
                hover:bg-[#20B653]
                hover:text-white
                transition-colors
                duration-300
              "
            >
              Explore memberships
            </a>

          </div>

        </div>


        {/* =====================================
            MEET OUR EXPERTS
        ===================================== */}

        <div className="
          relative
          h-[230px]
          md:h-[420px]
          lg:h-[480px]
          overflow-hidden
          bg-[#777777]
        ">

          {/* Dark Overlay */}
          <div className="
            absolute
            inset-0
            bg-black/5
          " />

          {/* Content */}
          <div className="
            absolute
            inset-0
            z-10
            flex
            flex-col
            justify-end
            px-5
            pb-5
            md:px-8
            lg:px-10
            md:pb-10
            text-white
          ">

            <h3 className="
              text-[23px]
              md:text-[28px]
              lg:text-[32px]
              font-normal
              tracking-[-0.03em]
            ">
              Meet Our Experts
            </h3>

            <p className="
              text-[11px]
              md:text-[12px]
              leading-[1.5]
              mt-2
              max-w-[390px]
            ">
              Our team combines clinical expertise with an in-depth
              understanding of skin and hair health, bringing
              precision and personalised care to every treatment.
            </p>

            <a
              href="#experts"
              className="
                inline-flex
                items-center
                justify-center
                w-fit
                mt-4
                px-5
                py-2.5
                bg-white
                text-[#222222]
                text-[11px]
                font-medium
                hover:bg-[#20B653]
                hover:text-white
                transition-colors
                duration-300
              "
            >
              Meet the team
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ApproachSection;
