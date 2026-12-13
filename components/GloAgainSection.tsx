
const GloAgainSection = () => {
  return (
    <section
      id="glo-again"
      className="w-full bg-white px-6 md:px-10 lg:px-12 py-12 md:py-16"
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-[5.5%] items-center">

        {/* Left Image */}
        <div className="w-full aspect-[1.11/1] overflow-hidden bg-[#D9D9D9]">

          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=90"
            alt="GLO skincare consultation"
            className="w-full h-full object-cover"
          />

        </div>

        {/* Right Content */}
        <div className="w-full">

          {/* Small Heading */}
          <h2 className="text-[14px] md:text-[15px] font-medium text-[#222222] mb-4">
            GLO AGAIN
          </h2>

          {/* Divider */}
          <div className="w-full border-t border-[#E5E5E5]" />

          {/* Main Heading */}
          <h3 className="text-[28px] sm:text-[32px] md:text-[36px] lg:text-[34px] xl:text-[36px] font-normal tracking-[-0.03em] leading-[1.2] text-[#222222] mt-8">
            Not sure what to book?
          </h3>

          {/* Description */}
          <div className="mt-6 space-y-1.5 text-[13px] md:text-[14px] leading-relaxed text-[#333333]">

            <p>
              That's what we're here for.
            </p>

            <p>
              Tell us what you want to work on and we'll help you find the right Glo treatment.
            </p>

          </div>

          {/* Optional CTA - Can enable later */}
          {/* 
          <a
            href="#contact"
            className="inline-block mt-7 px-7 py-3 bg-[#005C38] text-white text-[13px] hover:bg-[#20B45A] transition-colors"
          >
            Talk To Our Team
          </a>
          */}

        </div>

      </div>

    </section>
  );
};

export default GloAgainSection;
