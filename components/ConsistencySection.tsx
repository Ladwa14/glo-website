
const consistencyStages = [
  {
    month: "Month 01-04",
    title: "Start",
    description:
      "Understand your skin and establish your baseline.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
  },
  {
    month: "Month 05-08",
    title: "Build",
    description:
      "Treat consistently and adjust as your skin changes.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
  },
  {
    month: "Month 09-12",
    title: "Maintain",
    description:
      "Keep your skin supported with regular treatments and a personalised at-home routine.",
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function ConsistencySection() {
  return (
    <section className="bg-white px-5 py-14 md:px-8 md:py-16 lg:px-11">

      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-6 border-b border-[#E5EAE5] pb-4">
          <h2 className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#222222]">
            This Is What Consistency Looks Like
          </h2>
        </div>

        {/* Three Image Columns */}
        <div className="grid grid-cols-1 gap-[3px] md:grid-cols-3">

          {consistencyStages.map((stage) => (
            <div
              key={stage.title}
              className="aspect-[1/1] overflow-hidden bg-[#C8C8C8] md:aspect-[0.76/1]"
            >
              <img
                src={stage.image}
                alt={`${stage.title} skincare journey`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}

        </div>

        {/* Timeline */}
        <div className="relative mt-5 hidden md:grid md:grid-cols-3">

          {consistencyStages.map((stage, index) => (
            <div
              key={stage.month}
              className="relative flex items-center justify-center"
            >

              {/* Timeline Line */}
              <div
                className={`absolute left-0 right-0 top-1/2 border-t ${
                  index === 0
                    ? "border-[#25A866]"
                    : "border-dashed border-[#25A866]"
                }`}
              />

              {/* Month Label */}
              <span
                className={`relative z-10 px-3 py-1 font-[family-name:var(--font-figtree)] text-[11px] ${
                  index === 0
                    ? "bg-[#005C38] text-white"
                    : "bg-[#F5FBF6] text-[#333333]"
                }`}
              >
                {stage.month}
              </span>

            </div>
          ))}

        </div>

        {/* Mobile Month Labels */}
        <div className="mt-5 grid grid-cols-3 gap-2 md:hidden">
          {consistencyStages.map((stage, index) => (
            <div
              key={stage.month}
              className="text-center"
            >
              <span
                className={`inline-block px-2 py-1 font-[family-name:var(--font-figtree)] text-[10px] ${
                  index === 0
                    ? "bg-[#005C38] text-white"
                    : "bg-[#F5FBF6] text-[#333333]"
                }`}
              >
                {stage.month}
              </span>
            </div>
          ))}
        </div>

        {/* Stage Content */}
        <div className="mt-3 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-3">

          {consistencyStages.map((stage) => (
            <div
              key={stage.title}
              className="text-center"
            >

              <h3 className="font-[family-name:var(--font-figtree)] text-[16px] font-normal text-[#222222] md:text-[17px]">
                {stage.title}
              </h3>

              <p className="mx-auto mt-2 max-w-[350px] font-[family-name:var(--font-figtree)] text-[11px] leading-[1.5] text-[#444444]">
                {stage.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
