
const Footer = () => {
  return (
    <footer className="bg-[#20B653] text-white px-6 md:px-10 lg:px-12 pt-10 md:pt-8 pb-7">

      {/* Main Footer */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr_1.1fr_1.5fr] gap-x-8 gap-y-10 pb-12 md:pb-16">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">

          <a
            href="/"
            className="inline-block text-[38px] leading-none font-bold tracking-[-0.07em]"
          >
            glo
          </a>

          <p className="mt-6 text-[12px] leading-[1.8] text-white max-w-[210px]">
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
          </p>

        </div>

        {/* GLO */}
        <div>
          <h3 className="text-[12px] font-semibold mb-5">
            GLO
          </h3>

          <ul className="space-y-3 text-[12px] text-white/90">
            <li><a href="#about" className="hover:underline">About</a></li>
            <li><a href="#memberships" className="hover:underline">Membership</a></li>
            <li><a href="#careers" className="hover:underline">Careers</a></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-[12px] font-semibold mb-5">
            HELP
          </h3>

          <ul className="space-y-3 text-[12px] text-white/90">
            <li><a href="#faq" className="hover:underline">FAQs</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
            <li><a href="#pre-post-care" className="hover:underline">Pre/Post Care</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-[12px] font-semibold mb-5">
            LEGAL
          </h3>

          <ul className="space-y-3 text-[12px] text-white/90">
            <li><a href="#privacy" className="hover:underline">Privacy</a></li>
            <li><a href="#terms" className="hover:underline">Terms</a></li>
          </ul>
        </div>

        {/* Get In Touch */}
        <div>
          <h3 className="text-[12px] font-semibold mb-5 whitespace-nowrap">
            GET IN TOUCH
          </h3>

          <ul className="space-y-3 text-[12px] text-white/90">
            <li>
              <a href="#instagram" className="hover:underline">
                Instagram
              </a>
            </li>

            <li>
              <a href="#linkedin" className="hover:underline">
                LinkedIn
              </a>
            </li>

            <li>
              <a href="#facebook" className="hover:underline">
                Facebook
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="text-[12px] font-semibold mb-5 whitespace-nowrap">
            SAY HELLO TO US
          </h3>

          <div className="space-y-5 text-[12px] text-white/90">

            {/* Phone */}
            <div>
              <p className="mb-2">Contact Number</p>

              <a
                href="tel:+917056771118"
                className="underline underline-offset-2"
              >
                +91 7056771118
              </a>
            </div>

            {/* Email */}
            <div>
              <p className="mb-2">Email Id</p>

              <a
                href="mailto:relations@glo.in"
                className="underline underline-offset-2"
              >
                relations@glo.in
              </a>
            </div>

            {/* Locations */}
            <div>
              <p className="mb-3">Locations</p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">

                <a
                  href="#versova"
                  className="flex items-center gap-1.5 underline underline-offset-2 whitespace-nowrap"
                >
                  <svg
                    width="14"
                    height="14"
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
                  href="#andheri-west"
                  className="flex items-center gap-1.5 underline underline-offset-2 whitespace-nowrap"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  Andheri West
                </a>

              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-white/20 pt-5 text-center">

        <p className="text-[11px] text-white">
          © 2026 GLO. ALL RIGHTS RESERVED.
        </p>

      </div>

    </footer>
  );
};

export default Footer;
