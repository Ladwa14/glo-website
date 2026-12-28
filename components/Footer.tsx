
const Footer = () => {
  return (
    <footer className="bg-[#20B653] px-5 pt-8 pb-6 text-white md:px-10 md:pt-8 md:pb-7 lg:px-12">

      {/* Main Footer */}
      <div className="grid grid-cols-3 gap-x-3 gap-y-8 pb-8 md:grid-cols-3 md:gap-x-8 md:gap-y-10 md:pb-16 lg:grid-cols-[2fr_1fr_1fr_1fr_1.1fr_1.5fr]">

        {/* Brand */}
        <div className="col-span-3 md:col-span-1">

          <a
            href="/"
            className="inline-block text-[32px] font-bold leading-none tracking-[-0.07em] md:text-[38px]"
          >
            glo
          </a>

          <p className="mt-5 max-w-full font-[family-name:var(--font-figtree)] text-[16px] leading-[1.9] text-white/95 md:mt-6 md:max-w-[210px] md:text-[15px]">
            HI-TECH. RESULTS-DRIVEN. THOUGHTFULLY DELIVERED.
          </p>

        </div>

        {/* GLO */}
        <div>
          <h3 className="mb-4 whitespace-nowrap font-[family-name:var(--font-figtree)] text-[15px] font-semibold md:mb-5 md:text-[15px]">
            GLO
          </h3>

          <ul className="space-y-3 font-[family-name:var(--font-figtree)] text-[16px] text-white/90 md:text-[15px]">
            <li><a href="#about" className="hover:underline">About us</a></li>
            <li><a href="#memberships" className="hover:underline">Memberships</a></li>
            <li><a href="#careers" className="hover:underline">Careers</a></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="mb-4 whitespace-nowrap font-[family-name:var(--font-figtree)] text-[15px] font-semibold md:mb-5 md:text-[15px]">
            HELP
          </h3>

          <ul className="space-y-3 font-[family-name:var(--font-figtree)] text-[16px] text-white/90 md:text-[15px]">
            <li><a href="#faq" className="hover:underline">FAQs</a></li>
            <li><a href="#contact" className="hover:underline">Contact us</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="mb-4 whitespace-nowrap font-[family-name:var(--font-figtree)] text-[15px] font-semibold md:mb-5 md:text-[15px]">
            LEGAL
          </h3>

          <ul className="space-y-3 font-[family-name:var(--font-figtree)] text-[16px] text-white/90 md:text-[15px]">
            <li><a href="#privacy" className="hover:underline">Privacy policy</a></li>
            <li><a href="#terms" className="hover:underline">Terms & conditions</a></li>
          </ul>
        </div>

        {/* Socials */}
        <div className="col-span-1 mt-1 md:col-span-1 md:mt-0">
          <h3 className="mb-4 whitespace-nowrap font-[family-name:var(--font-figtree)] text-[14px] font-semibold md:mb-5 md:text-[15px]">
            SOCIALS
          </h3>

          <ul className="space-y-3 font-[family-name:var(--font-figtree)] text-[16px] text-white/90 md:text-[15px]">
            <li>
              <a href="#instagram" className="hover:underline">
                Instagram
              </a>
            </li>

            <li>
              <a href="#facebook" className="hover:underline">
                Facebook
              </a>
            </li>

            <li>
              <a href="#youtube" className="hover:underline">
                YouTube
              </a>
            </li>

            <li>
              <a href="#x" className="hover:underline">
                X
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="col-span-2 mt-1 md:col-span-1 md:mt-0">
          <h3 className="mb-4 whitespace-nowrap font-[family-name:var(--font-figtree)] text-[14px] font-semibold md:mb-5 md:text-[15px]">
            SAY HELLO.
          </h3>

          <div className="space-y-5 font-[family-name:var(--font-figtree)] text-[16px] text-white/90 md:text-[15px]">

            {/* Contact Description */}
            <p>
              For appointments, enquiries or treatment guidance,
              our team is here to help.
            </p>

            {/* Phone */}
            <div>
              <a
                href="tel:+919619666694"
                className="underline underline-offset-2"
              >
                +91 9619666694
              </a>
            </div>

            {/* Email */}
            <div>
              <a
                href="mailto:relations@glo.in"
                className="underline underline-offset-2 break-all"
              >
                relations@glo.in
              </a>
            </div>

            {/* Locations */}
            <div>
              <p className="mb-3">LOCATIONS</p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 md:gap-x-5">

                <a
                  href="#versova"
                  className="flex items-center gap-1.5 whitespace-nowrap underline underline-offset-2"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  Versova
                </a>

                <a
                  href="#bandra"
                  className="flex items-center gap-1.5 whitespace-nowrap underline underline-offset-2"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  Bandra
                </a>

              </div>
            </div>

            {/* Opening Hours */}
            <div>
              <p>Open daily | 10 am – 9 pm</p>
            </div>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-white/20 pt-5 text-center">

        <p className="font-[family-name:var(--font-figtree)] text-[14px] text-white md:text-[15px]">
          © 2026 GLO. ALL RIGHTS RESERVED.
        </p>

      </div>

    </footer>
  );
};

export default Footer;
