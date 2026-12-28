
"use client";

const videos = [
  {
    id: 1,
    video: "/videos/glo-social.mp4",
    title: "Follow Us",
    linkText: "@glo",
    link: "https://www.instagram.com/",
  },
  {
    id: 2,
    video: "/videos/glo-collaboration.mp4",
    title: "Let's Collaborate",
    linkText: "Collabs",
    link: "#contact",
  },
  {
    id: 3,
    video: "/videos/glo-treatment.mp4",
    title: "Consistent Care",
    linkText: "Memberships",
    link: "#memberships",
  },
  {
    id: 4,
    video: "/videos/glo-events.mp4",
    title: "Plan Your Next Event",
    linkText: "Events",
    link: "#events",
  },
];

const VideoGallerySection = () => {
  return (
    <section
      id="glo-community"
      className="w-full bg-white py-10 md:py-16 overflow-hidden"
    >

      {/* Section Heading */}
      <div className="px-6 md:px-10 lg:px-12 mb-6 md:mb-8">

        <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">

          <h2 className="text-[15px] md:text-[18px] font-medium tracking-wide text-[#252525]">
            THE GLO EXPERIENCE
          </h2>

        </div>

      </div>

      {/* ===================================== */}
      {/* MOBILE GALLERY */}
      {/* ===================================== */}

      <div
        className="
          flex
          md:hidden
          w-full
          gap-[3px]
          overflow-x-auto
          overflow-y-hidden
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
          snap-x
          snap-mandatory
        "
      >

        {videos.map((item, index) => (
          <div
            key={item.id}
            className={`
              relative
              shrink-0
              h-[145px]
              overflow-hidden
              bg-[#D9D9D9]
              snap-center
              ${index === 0 ? "basis-[20%]" : "basis-[60%]"}
            `}
          >

            <video
              src={item.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={item.title}
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
              "
            />

          </div>
        ))}

      </div>

      {/* ===================================== */}
      {/* DESKTOP GALLERY */}
      {/* ===================================== */}

      <div className="
        hidden
        md:grid
        md:grid-cols-4
        gap-[3px]
        w-full
      ">

        {videos.map((item) => (
          <div
            key={item.id}
            className="
              relative
              w-full
              h-[280px]
              lg:h-[380px]
              overflow-hidden
              bg-[#D9D9D9]
              group
            "
          >

            <video
              src={item.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={item.title}
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

          </div>
        ))}

      </div>

    </section>
  );
};

export default VideoGallerySection;
