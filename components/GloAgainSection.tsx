
const GloAgainSection = () => {
  return (
    <section
      id="glo-again"
      className="w-full bg-white px-6 md:px-10 lg:px-12 py-10 md:py-16"
    >

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-5
        md:gap-12
        lg:gap-[5.5%]
        items-center
      ">

        {/* Mobile Heading */}
        <div className="md:hidden">

          <h2 className="text-[15px] font-medium text-[#222222] pb-4">
            GLO AGAIN
          </h2>

          <div className="w-full border-t border-[#E5E5E5]" />

        </div>

        {/* Left Image */}
        <div className="
          w-full
          aspect-[1.11/1]
          md:aspect-[1.11/1]
          overflow-hidden
          bg-[#D9D9D9]
        ">

          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=90"
            alt="GLO skincare consultation"
            loading="lazy"
            className="w-full h-full object-cover"
          />

        </div>

        {/* Right Content */}
        <div className="w-full">

          {/* Desktop Heading */}
          <div className="hidden md:block">

            <h2 className="text-[14px] md:text-[15px] font-medium text-[#222222] mb-4">
              GLO AGAIN
            </h2>

            <div className="w-full border-t border-[#E5E5E5]" />

          </div>

          {/* Main Heading */}
          <h3 className="
            text-[25px]
            sm:text-[28px]
            md:text-[36px]
            lg:text-[34px]
            xl:text-[36px]
            font-normal
            tracking-[-0.03em]
            leading-[1.2]
            text-[#222222]
            mt-4
            md:mt-8
          ">
            Not sure which treatment to book?
          </h3>

          {/* Description */}
          <div className="
            mt-4
            md:mt-6
            space-y-2
            text-[13px]
            md:text-[14px]
            leading-relaxed
            text-[#333333]
          ">

            <p>
              That's what we're here for.
            </p>

            <p>
              Our team can help you better understand your skin,
              discuss your concerns and recommend the most suitable
              treatment.
            </p>

          </div>

          {/* Consultation CTA */}
          <a
            href="#contact"
            className="
              flex
              items-center
              justify-center
              w-full
              md:w-fit
              md:min-w-[200px]
              mt-5
              md:mt-7
              px-7
              py-3
              bg-[#005C38]
              text-white
              text-[14px]
              font-medium
              text-center
              hover:bg-[#20B45A]
              transition-colors
              duration-300
            "
          >
            Book a consultation
          </a>

        </div>

      </div>

    </section>
  );
};

export default GloAgainSection;
