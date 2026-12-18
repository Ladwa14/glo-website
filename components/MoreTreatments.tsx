
const treatments = [
  {
    title: "Hi-Tech Facials",
    description: "Clear · Brighten · Resurface",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85",
    link: "/facials",
  },
  {
    title: "Peels",
    description: "Tone · Pigmentation · Rejuvenation",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    link: "/peels",
  },
  {
    title: "Injectibles",
    description: "Hydrate · Recover · Recharge",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85",
    link: "/injectables",
  },
  {
    title: "Facials",
    description: "Hydrate · Restore · Glow",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=85",
    link: "/facials",
  },
];

export default function MoreTreatments() {
  return (
    <section className="bg-white px-5 py-9 md:px-9 md:py-16 lg:px-12">

      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-4 border-b border-[#E5EAE5] pb-3 md:mb-6 md:pb-4">
          <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222] md:text-[15px]">
            More Treatments
          </h2>
        </div>

        {/* Treatment Cards */}
        <div className="flex gap-1 overflow-x-auto snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-4 md:gap-[3px] md:overflow-visible">

          {treatments.map((treatment) => (
            <a
              href={treatment.link}
              key={treatment.title}
              className="group block w-[92%] shrink-0 snap-start md:w-full md:min-w-0"
            >

              {/* Image */}
              <div className="relative aspect-[0.6/1] overflow-hidden bg-[#777777] md:aspect-[0.75/1]">

                <img
                  src={treatment.image}
                  alt={treatment.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/40 transition-colors duration-500 group-hover:bg-black/50" />

                {/* Centered Title */}
                <div className="absolute inset-0 flex items-center justify-center p-3">

                  <h3 className="text-center font-[family-name:var(--font-figtree)] text-[20px] font-medium text-white md:text-[16px]">
                    {treatment.title}
                  </h3>

                </div>

              </div>

              {/* Description */}
              <p className="mt-2 pb-1 text-center font-[family-name:var(--font-figtree)] text-[15px] leading-[1.5] text-[#333333] md:text-[15px]">
                {treatment.description}
              </p>

            </a>
          ))}

        </div>

      </div>

    </section>
  );
}
