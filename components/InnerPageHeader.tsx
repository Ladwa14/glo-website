
"use client";

import { useState } from "react";

type MenuType = "treatments" | "concerns" | null;

const treatmentItems = [
  "Facials",
  "Peels",
  "Laser",
  "IV Drips",
  "Hair",
];

const concernItems = [
  "Acne",
  "Tanning",
  "Pigmentation",
  "Dullness",
  "Pores + Texture",
  "Lines + Ageing",
  "Hair Fall",
];

const announcements = [
  "JUST DROPPED — THE SALMON DNA FACIAL →",
  "THE GLO EDIT — WHAT PDRN ACTUALLY DOES →",
  "JUST DROPPED — THE SALMON DNA FACIAL →",
];

const InnerPageHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<MenuType>(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveSubmenu(null);
  };

  const toggleMenu = () => {
    if (menuOpen) {
      closeMenu();
    } else {
      setMenuOpen(true);
      setActiveSubmenu(null);
    }
  };

  const renderSubmenu = (title: string, items: string[]) => (
    <div className="px-6 md:px-[5.5%] pt-4 pb-7">

      {/* Back Navigation */}
      <button
        onClick={() => setActiveSubmenu(null)}
        className="flex items-center gap-6 mb-3 text-black hover:text-[#20B45A] transition-colors"
      >
        <svg
          width="20"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M15 18L9 12L15 6" />
        </svg>

        <span className="text-[13px] uppercase tracking-wide">
          {title}
        </span>
      </button>

      {/* Submenu Items */}
      <div className="ml-[39px] flex flex-col items-start">

        {items.map((item) => (
          <a
            key={item}
            href={`/treatments#${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            onClick={closeMenu}
            className="py-[11px] text-[13px] text-black hover:text-[#20B45A] transition-colors"
          >
            {item}
          </a>
        ))}

      </div>

    </div>
  );

  return (
    <header className="relative w-full z-50">

      {/* Announcement Bar */}
      <div className="h-[30px] bg-[#20B45A] text-white overflow-hidden flex items-center">

        <div className="glo-marquee flex whitespace-nowrap">

          {[...Array(3)].flatMap(() => announcements).map((item, index) => (
            <span
              key={index}
              className="text-[10px] md:text-[11px] tracking-wide mx-7"
            >
              {item}
              <span className="ml-7 text-white/50">•</span>
            </span>
          ))}

        </div>

      </div>

      {/* Main Header */}
      <div
        className={`relative h-[75px] px-6 md:px-10 lg:px-[5.5%] flex items-center justify-between transition-colors duration-300 ${
          menuOpen
            ? "bg-white text-black"
            : "bg-[#F5FBF6] text-black"
        }`}
      >

        {/* Left Navigation */}
        <div className="flex items-center gap-7">

          {/* Menu Button */}
          <button
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="w-7 h-7 flex items-center justify-center"
          >
            {menuOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M18 6L6 18M6 6L18 18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 7H21M3 12H21M3 17H21" />
              </svg>
            )}
          </button>

          <a
            href="/memberships"
            className="hidden md:block text-[13px] tracking-wide hover:text-[#20B45A] transition-colors"
          >
            MEMBERSHIPS
          </a>

        </div>

        {/* Center Logo */}
        <a
          href="/"
          onClick={closeMenu}
          className="absolute left-1/2 -translate-x-1/2 text-[36px] font-bold tracking-[-0.07em] text-[#20B45A]"
        >
          glo
        </a>

        {/* Right Navigation */}
        <a
          href="/book"
          className="text-[13px] tracking-wide hover:text-[#20B45A] transition-colors"
        >
          BOOK
        </a>

      </div>

      {/* Dropdown Navigation */}
      <div
        className={`absolute top-[105px] left-0 w-full bg-white text-black overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen
            ? "max-h-[650px] opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >

        {!activeSubmenu ? (

          /* Main Menu */
          <div className="px-6 md:px-[5.5%] pt-4 pb-6">

            {/* Treatments */}
            <button
              onClick={() => setActiveSubmenu("treatments")}
              className="w-full flex items-center justify-between py-3 text-[13px] hover:text-[#20B45A] transition-colors"
            >
              <span>TREATMENTS</span>

              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M9 5L16 12L9 19" />
              </svg>
            </button>

            {/* Concerns */}
            <button
              onClick={() => setActiveSubmenu("concerns")}
              className="w-full flex items-center justify-between py-3 text-[13px] hover:text-[#20B45A] transition-colors"
            >
              <span>CONCERNS</span>

              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M9 5L16 12L9 19" />
              </svg>
            </button>

            {/* About */}
            <a
              href="/about"
              onClick={closeMenu}
              className="block py-3 text-[13px] hover:text-[#20B45A] transition-colors"
            >
              ABOUT
            </a>

          </div>

        ) : activeSubmenu === "treatments" ? (

          renderSubmenu("Treatments", treatmentItems)

        ) : (

          renderSubmenu("Concerns", concernItems)

        )}

      </div>

    </header>
  );
};

export default InnerPageHeader;
