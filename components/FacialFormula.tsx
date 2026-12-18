
"use client";

import { useState } from "react";

type Ingredient = {
  name: string;
  subtitle?: string;
  description: string;
  image: string;
};

const defaultIngredients: Ingredient[] = [
  {
    name: "Ectoin",
    description: "Helps stressed skin retain hydration.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Hyaluronic Acid",
    description:
      "Attracts and retains moisture to leave skin hydrated, plump and smooth.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Ceramides",
    description:
      "Help strengthen the skin barrier and lock in essential moisture.",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function FacialFormula({
  ingredients = defaultIngredients,
}: {
  ingredients?: Ingredient[];
}) {
  const [activeIngredient, setActiveIngredient] = useState(0);

  const active = ingredients[activeIngredient];

  if (!active) return null;

  return (
    <section className="bg-[#F5FBF6] px-5 py-9 md:px-9 md:py-16 lg:px-12">

      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-4 border-b border-[#DFE8E0] pb-3 md:mb-6 md:pb-4">
          <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222] md:text-[15px]">
            The Formula
          </h2>
        </div>

        {/* Ingredient Tabs */}
        <div className="mb-3 flex flex-wrap items-center gap-1.5 md:gap-2">

          {ingredients.map((ingredient, index) => (
            <button
              key={ingredient.name}
              type="button"
              onClick={() => setActiveIngredient(index)}
              className={`px-2.5 py-1.5 font-[family-name:var(--font-figtree)] text-[13px] transition-colors duration-300 md:px-3 md:py-2 md:text-[15px] ${
                activeIngredient === index
                  ? "bg-[#286B4B] text-white"
                  : "bg-white text-[#333333] hover:bg-[#E8F1EA]"
              }`}
            >
              {ingredient.name}
            </button>
          ))}

        </div>

        {/* Ingredient Content */}
        <div className="grid grid-cols-1 overflow-hidden md:grid-cols-2">

          {/* Ingredient Image */}
          <div className="relative aspect-[1.4/1] overflow-hidden bg-[#C8C8C8] md:aspect-auto md:min-h-[300px]">

            <img
              key={active.image}
              src={active.image}
              alt={active.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
            />

          </div>

          {/* Ingredient Description */}
          <div className="flex min-h-0 flex-col justify-center bg-white px-4 py-5 md:min-h-[220px] md:px-8 md:py-10 lg:px-12">

            <h3 className="font-[family-name:var(--font-figtree)] text-[21px] font-normal text-[#222222] md:text-[30px]">
              {active.name}
            </h3>

            {active.subtitle && (
              <p className="mt-1.5 font-[family-name:var(--font-figtree)] text-[13px] font-medium text-[#286B4B] md:mt-2 md:text-[15px]">
                {active.subtitle}
              </p>
            )}

            <p className="mt-2 font-[family-name:var(--font-figtree)] text-[13px] leading-[1.65] text-[#444444] md:mt-3 md:max-w-[450px] md:text-[15px] md:leading-[1.7]">
              {active.description}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
