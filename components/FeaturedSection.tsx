
"use client";

const featuredTreatments = [
  {
    title: "Salmon DNA",
    description:
      "An advanced PDRN-powered skin treatment designed to support skin renewal, improve elasticity and restore a smoother, healthier-looking complexion.",
    duration: "60 mins",
    memberPrice: "₹8,500",
    dropPrice: "₹10,000",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "GLO RENEW",
    description:
      "An advanced retinol-based resurfacing peel designed to revive dull, sun-damaged skin, refine uneven texture and reveal a smoother, brighter and more youthful-looking complexion.",
    duration: "30 mins",
    memberPrice: "₹5,000",
    dropPrice: "₹5,500",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "The Peptide",
    description:
      "An advanced peptide-powered facial designed to soften the appearance of early fine lines, refine texture and restore a smoother, fresher-looking complexion.",
    duration: "60 mins",
    memberPrice: "₹8,200",
    dropPrice: "₹9,500",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "C GLO",
    description:
      "A carbon-assisted laser facial designed to address dullness, excess oil and uneven-looking skin tone, revealing a smoother, clearer and more radiant-looking complexion.",
    duration: "60 mins",
    memberPrice: "₹10,000",
    dropPrice: "₹12,000",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "GLO MULTI ACTION SIGNATURE PEEL",
    description:
      "An advanced biphasic resurfacing peel that combines exfoliation, skin revitalisation and hydration to refine uneven texture, restore radiance and reveal a smoother, fresher and more luminous complexion.",
    duration: "30 mins",
    memberPrice: "₹7,200",
    dropPrice: "₹8,000",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=90",
  },
];

const FeaturedSection = () => {
  // Desktop gallery images
  const main = featuredTreatments[0];
  const left = featuredTreatments[1];
  const leftOuter = featuredTreatments[2];
  const right = featuredTreatments[3];
  const rightOuter = featuredTreatments[4];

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

      {/* ================================== */}
      {/* MOBILE LAYERED FEATURED GALLERY */}
      {/* ================================== */}

      <div className="md:hidden mt-4">

        {/* Gallery */}
        <div className="relative w-full h-[465px]">

          {/* Left Outer Image */}
          <div className="
            absolute
            left-0
            bottom-0
            w-[14%]
            h-[50%]
            overflow-hidden
            bg-[#D9D9D9]
          ">
            <img
              src={leftOuter.image}
              alt={leftOuter.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Left Image */}
          <div className="
            absolute
            left-[5%]
            bottom-0
            w-[19%]
            h-[50%]
            overflow-hidden
            bg-[#D9D9D9]
          ">
            <img
              src={left.image}
              alt={left.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Image */}
          <div className="
            absolute
            right-[5%]
            bottom-0
            w-[19%]
            h-[50%]
            overflow-hidden
            bg-[#D9D9D9]
          ">
            <img
              src={right.image}
              alt={right.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Outer Image */}
          <div className="
            absolute
            right-0
            bottom-0
            w-[14%]
            h-[50%]
            overflow-hidden
            bg-[#D9D9D9]
          ">
            <img
              src={rightOuter.image}
              alt={rightOuter.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Center Featured Image */}
          <div className="
            absolute
            left-1/2
            -translate-x-1/2
            top-0
            w-[82%]
            h-full
            overflow-hidden
            z-[2]
            bg-[#C9C9C9]
          ">

            <img
              src={main.image}
              alt={main.title}
              className="w-full h-full object-cover"
            />

            {/* Pricing */}
            <div className="
              absolute
              top-0
              left-0
              w-full
              flex
              items-center
              justify-center
              flex-wrap
              gap-x-2
              gap-y-1
              px-1
              py-4
              text-[10px]
              text-[#292929]
              bg-white/75
            ">

              <span>{main.duration}</span>

              <span>•</span>

              <span className="text-[#20A957]">
                Member: {main.memberPrice}
              </span>

              <span>•</span>

              <span>
                Drop-in: {main.dropPrice}
              </span>

            </div>

          </div>

        </div>

        {/* Treatment Details */}
        <div className="px-[10.5%] pt-4 pb-5">

          <h3 className="text-[15px] font-medium text-[#222222]">
            {main.title}
          </h3>

          <p className="
            mt-2
            text-[12px]
            leading-[1.5]
            text-[#333333]
          ">
            {main.description}
          </p>

        </div>

      </div>

      {/* ================================== */}
      {/* DESKTOP ORIGINAL ASYMMETRIC GALLERY */}
      {/* ================================== */}

      <div className="
        hidden
        md:block
        relative
        w-full
        mt-8
        h-[460px]
        lg:h-[465px]
      ">

        {/* Left Outer Image */}
        <div className="
          absolute
          left-0
          bottom-0
          w-[14.5%]
          h-[45%]
          overflow-hidden
        ">
          <img
            src={leftOuter.image}
            alt={leftOuter.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Left Image */}
        <div className="
          absolute
          left-[14.6%]
          bottom-0
          w-[19.8%]
          h-[50%]
          overflow-hidden
        ">
          <img
            src={left.image}
            alt={left.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Left Text */}
       
{/* Left Text */}
<div className="
  absolute
  left-6
  md:left-[2.2%]
  top-[25%]
  md:top-[25%]
  z-10
  w-[27%]
  max-w-[330px]
">

  <h3 className="
    text-[15px]
    md:text-[16px]
    font-medium
    text-[#222222]
  ">
    {main.title}
  </h3>

  <p className="
    mt-3
    text-[12px]
    md:text-[13px]
    leading-[1.45]
    text-[#333333]
    max-w-full
  ">
    {main.description}
  </p>

</div>


        {/* Center Featured Image */}
        <div className="
          absolute
          left-1/2
          -translate-x-1/2
          top-0
          w-[31%]
          h-full
          overflow-hidden
          z-[2]
        ">
          <img
            src={main.image}
            alt={main.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Image */}
        <div className="
          absolute
          right-[14.6%]
          bottom-0
          w-[19.8%]
          h-[50%]
          overflow-hidden
        ">
          <img
            src={right.image}
            alt={right.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Pricing */}
        <div className="
          absolute
          right-[2.2%]
          top-[43%]
          z-10
          text-[12px]
          md:text-[13px]
          text-[#222222]
          flex
          items-center
          gap-3
          whitespace-nowrap
        ">

          <span>{main.duration}</span>

          <span>•</span>

          <span className="text-[#20A957]">
            Member: {main.memberPrice}
          </span>

          <span>•</span>

          <span>Drop-in: {main.dropPrice}</span>

        </div>

        {/* Right Outer Image */}
        <div className="
          absolute
          right-0
          bottom-0
          w-[14.5%]
          h-[45%]
          overflow-hidden
        ">
          <img
            src={rightOuter.image}
            alt={rightOuter.title}
            className="w-full h-full object-cover"
          />
        </div>

      </div>

    </section>
  );
};

export default FeaturedSection;
