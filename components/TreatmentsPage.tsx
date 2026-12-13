
"use client";

import { useState } from "react";



const baseTreatments = [
  {
    id: 1,
    category: "Facials",
    title: "All-In",
    description:
      "A multi-corrective facial that combines the replenishing hydration and radiance of Hydrate + Glow with the contouring and clarifying benefits of Sculpt + Clear in a single 30-minute treatment.",
    memberPrice: "$165",
    dropPrice: "$185",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    areaTitle: "Skin Concerns",
    areas: [
      "Fine lines and wrinkles",
      "Loss of firmness, elasticity and facial definition",
      "Uneven texture and enlarged pores",
      "Dehydrated skin",
      "Dull or uneven skin tone",
      "Puffiness",
    ],
  },
  {
    id: 2,
    category: "Injectables",
    title: "Stingers",
    description:
      "Precision neuromodulator treatments that soften dynamic wrinkles and prevent new ones. No downtime.",
    memberPrice: "$165",
    dropPrice: "$185",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    areaTitle: "Treatable Areas",
    areas: [
      "Forehead lines",
      "11s (Glabella)",
      "Brow lift",
      "Crow's feet",
      "Bunny lines",
      "DAO (depressor anguli oris)",
      "Gummy smile",
      "Lip flip and perioral",
      "Mentalis muscle",
      "Cosmetic masseter",
      "Neck",
    ],
  },
  {
    id: 3,
    category: "Needling",
    title: "The Longevity",
    description:
      "Microneedling with PDRN supports skin rejuvenation, visibly refining texture and reducing the appearance of fine lines.",
    memberPrice: "$165",
    dropPrice: "$185",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85",
    areaTitle: "Skin Concerns",
    areas: [
      "Uneven texture",
      "Acne scars",
      "Fine lines and wrinkles",
      "Enlarged pores",
      "Uneven tone and visible discoloration",
      "Hyperpigmentation",
      "Post-inflammatory hyperpigmentation (PIH)",
    ],
  },
];

// Repeat the 3 treatments three times (9 cards)
const treatments = Array.from({ length: 3 }, (_, group) =>
  baseTreatments.map((item) => ({
    ...item,
    id: group * 3 + item.id,
  }))
).flat();


const categories = [
  "All",
  "Injectables",
  "Facials",
  "Needling",
];

const TreatmentsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTreatments =
    activeCategory === "All"
      ? treatments
      : treatments.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main className="bg-[#F3F7F2] min-h-screen">

      {/* Page Introduction */}
      <section className="px-6 md:px-10 lg:px-12 pt-8 pb-5">

        {/* Breadcrumb */}
        <div className="flex items-center gap-3 text-[11px] text-[#888888] mb-8">
          <a href="/" className="hover:text-[#20B653]">
            Home
          </a>

          <span>•</span>

          <span>Treatments</span>
        </div>

        {/* Heading */}
        <h1 className="text-[26px] md:text-[30px] font-medium text-[#222222]">
          All Treatments
        </h1>

        <p className="text-[13px] md:text-[14px] text-[#333333] mt-3">
          High-tech facials, advanced needling treatments, and top-tier injectables.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mt-6">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-[11px] md:text-[12px] border transition-colors duration-200 ${
                activeCategory === category
                  ? "bg-[#005C38] border-[#005C38] text-white"
                  : "bg-white/50 border-[#DDE5DD] text-[#222222] hover:bg-[#E6F0E7]"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

      </section>

      {/* Treatments Listing */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-[3px]">

        {filteredTreatments.map((item) => (

          <article
            key={item.id}
            className="grid grid-cols-1 sm:grid-cols-2 min-w-0 bg-[#F3F7F2]"
          >

            {/* Treatment Image */}
            <div className="relative min-h-[300px] sm:min-h-[420px] overflow-hidden bg-[#C9C9C9]">

              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

            </div>

            {/* Treatment Information */}
            <div className="flex flex-col p-5 md:p-6 lg:p-7 min-w-0">

              {/* Category */}
              <span className="text-[10px] text-[#999999] mb-1">
                {item.category === "Facials"
                  ? "Facial"
                  : item.category}
              </span>

              {/* Title */}
              <h2 className="text-[19px] font-medium text-[#222222]">
                {item.title}
              </h2>

              {/* Description */}
              <p className="text-[12px] leading-[1.5] text-[#333333] mt-3">
                {item.description}
              </p>

              {/* Pricing */}
              <div className="flex flex-wrap items-center gap-2 mt-4 text-[12px]">

                <span className="text-[#20B653]">
                  Member: {item.memberPrice}
                </span>

                <span className="text-[#777777]">•</span>

                <span className="text-[#333333]">
                  Drop-in: {item.dropPrice}
                </span>

              </div>

              {/* Divider */}
              <div className="border-t border-[#E1E8E1] mt-5 mb-4" />

              {/* Treatable Areas */}
              <div className="flex-1">

             <h3 className="text-[13px] text-[#888888] mb-3">
  {item.areaTitle}
</h3>

                <ul className="list-disc pl-4 space-y-2 text-[11px] leading-[1.4] text-[#333333]">

                  {item.areas.map((area, index) => (
                    <li key={index}>{area}</li>
                  ))}

                </ul>

              </div>

              {/* Book Now */}
              <a
                href={`/book? treatment=${encodeURIComponent(item.title)}`}
                className="flex items-center justify-center w-full bg-white border border-[#E8E8E8] py-2.5 mt-6 text-[12px] text-[#222222] hover:bg-[#005C38] hover:text-white transition-colors duration-300"
              >
                Book Now
              </a>

              {/* Know More */}
              <a
                href={`/treatments/${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="inline-flex items-center gap-2 mt-4 text-[11px] text-[#333333] hover:text-[#20B653] transition-colors"
              >
                Know More
                <span>→</span>
              </a>

            </div>

          </article>

        ))}

      </section>

      {/* Empty State */}
      {filteredTreatments.length === 0 && (
        <div className="py-20 text-center text-[14px] text-[#777777]">
          No treatments found.
        </div>
      )}

    </main>
  );
};

export default TreatmentsPage;
