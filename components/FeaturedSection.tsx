
const FeaturedSection = () => {
  return (
    <section
      id="featured"
      className="bg-[#F3F7F2] pt-10 md:pt-14 pb-12 overflow-hidden"
    >
      {/* Section Heading */}
      <div className="px-6 md:px-10 lg:px-12">
        <div className="border-b border-[#DDE5DD] pb-4">
          <h2 className="text-[15px] md:text-[18px] font-medium tracking-wide text-[#252525]">
            FEATURED AT GLO
          </h2>
        </div>
      </div>

      {/* Featured Gallery */}
      <div className="relative w-full mt-8 h-[460px] md:h-[465px]">

        {/* Left Outer Image */}
        <div className="absolute left-0 bottom-0 w-[14.5%] h-[45%] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"
            alt="GLO featured skincare"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Left Image */}
        <div className="absolute left-[14.6%] bottom-0 w-[19.8%] h-[50%] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=85"
            alt="GLO facial treatment"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Left Text */}
        <div className="absolute left-6 md:left-[2.2%] top-[35%] md:top-[34%] z-10 max-w-[30%]">
          <h3 className="text-[15px] md:text-[16px] font-medium text-[#222222]">
            Glo Sculpt
          </h3>

          <p className="mt-3 text-[12px] md:text-[13px] leading-[1.4] text-[#333333] max-w-[330px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt.
          </p>
        </div>

        {/* Center Featured Image */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[31%] h-full overflow-hidden z-[2]">
          <img
            src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=90"
            alt="Featured GLO treatment"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Image */}
        <div className="absolute right-[14.6%] bottom-0 w-[19.8%] h-[50%] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=85"
            alt="GLO skincare experience"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Text */}
        <div className="absolute right-[2.2%] top-[43%] z-10 text-[12px] md:text-[13px] text-[#222222] flex items-center gap-3 whitespace-nowrap">
          <span>30 mins</span>
          <span>•</span>
          <span>₹ 790</span>
        </div>

        {/* Right Outer Image */}
        <div className="absolute right-0 bottom-0 w-[14.5%] h-[45%] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=85"
            alt="GLO wellness treatment"
            className="w-full h-full object-cover"
          />
        </div>

      </div>

    </section>
  );
};

export default FeaturedSection;
