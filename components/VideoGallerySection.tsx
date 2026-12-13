
const videos = [
  {
    id: 1,
    video: "/videos/glo-social.mp4",
    title: "Follow Us",
    linkText: "@glo",
    link: "https://www.instagram.com/",
    aspect: "aspect-[3/4]",
  },
  {
    id: 2,
    video: "/videos/glo-collaboration.mp4",
    title: "Let's Collaborate",
    linkText: "Collabs",
    link: "#contact",
    aspect: "aspect-[2/3]",
  },
  {
    id: 3,
    video: "/videos/glo-treatment.mp4",
    title: "Consistent Care",
    linkText: "Memberships",
    link: "#memberships",
    aspect: "aspect-square",
  },
  {
    id: 4,
    video: "/videos/glo-events.mp4",
    title: "Plan Your Next Event",
    linkText: "Events",
    link: "#events",
    aspect: "aspect-[3/4]",
  },
];

const VideoGallerySection = () => {
  return (
    <section
      id="glo-community"
      className="w-full bg-white py-12 md:py-16 overflow-hidden"
    >

      {/* Section Heading */}
      <div className="px-6 md:px-10 lg:px-12 mb-8">

        <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4">

          <h2 className="text-[15px] md:text-[18px] font-medium tracking-wide text-[#252525]">
            THE GLO EXPERIENCE
          </h2>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] md:text-[14px] text-[#20A957] hover:text-[#005C38] transition-colors"
          >
            Follow Us
          </a>

        </div>

      </div>

      {/* Video Gallery */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[3px] w-full items-start">

        {videos.map((item) => (
          <div
            key={item.id}
            className={`w-full ${
              item.id === 2 ? "lg:mt-0" : ""
            }`}
          >

            {/* Video */}
            <div className={`relative w-full ${item.aspect} overflow-hidden bg-[#D9D9D9] group`}>

              <video
                src={item.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

            </div>

            {/* Video Caption */}
            <div className="flex items-center justify-between gap-2 px-1 py-3 text-[#333333]">

              <p className="text-[11px] md:text-[12px] font-normal">
                {item.title}
              </p>

              <a
                href={item.link}
                target={item.link.startsWith("http") ? "_blank" : undefined}
                rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-[11px] md:text-[12px] whitespace-nowrap hover:text-[#20B653] transition-colors"
              >
                → {item.linkText}
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default VideoGallerySection;
