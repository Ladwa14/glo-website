
"use client";

type FacialStep = {
  number: string;
  title: string;
  whatWeDo: string;
  whyItMatters: string;
  duration: string;
};

type FacialStepsAndFrequencyProps = {
  steps?: FacialStep[];
};

const defaultSteps: FacialStep[] = [
  {
    number: "01",
    title: "Lorem Ipsum",
    whatWeDo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    whyItMatters:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    duration: "30 minutes",
  },
  {
    number: "02",
    title: "See Do",
    whatWeDo:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    whyItMatters:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    duration: "30 minutes",
  },
];

export default function FacialStepsAndFrequency({
  steps = defaultSteps,
}: FacialStepsAndFrequencyProps) {
  return (
    <section className="bg-white px-6 py-12 md:px-9 md:py-16 lg:px-12">
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="mb-6 border-b border-[#E5EAE5] pb-4">
          <h2 className="font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase tracking-[0.04em] text-[#222222]">
            Your Facial Step by Step
          </h2>
        </div>

        {/* Steps */}
        <div>
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`grid grid-cols-1 gap-4 py-6 md:grid-cols-[35px_1fr] md:gap-5 lg:py-7 ${
                index !== steps.length - 1
                  ? "border-b border-[#E8E8E8]"
                  : ""
              }`}
            >
              {/* Step Number */}
              <div className="flex items-start gap-3 md:gap-0">
                <span className="font-[family-name:var(--font-figtree)] text-[11px] text-[#777777]">
                  {step.number}
                </span>
                <span className="h-px w-5 bg-[#E5EAE5] md:hidden" />
              </div>

              {/* Step Content */}
              <div>
                <h3 className="mb-4 font-[family-name:var(--font-figtree)] text-[12px] font-medium uppercase text-[#222222]">
                  {step.title}
                </h3>

                <div className="grid grid-cols-1 gap-y-3 md:grid-cols-[80px_1fr] md:gap-x-3 lg:grid-cols-[80px_1fr]">

                  {/* What We Do */}
                  <span className="font-[family-name:var(--font-figtree)] text-[11px] text-[#999999]">
                    What we do
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[11px] leading-[1.6] text-[#333333]">
                    {step.whatWeDo}
                  </p>

                  {/* Why It Matters */}
                  <span className="font-[family-name:var(--font-figtree)] text-[11px] text-[#999999]">
                    Why it matters
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[11px] leading-[1.6] text-[#333333]">
                    {step.whyItMatters}
                  </p>

                  {/* Duration */}
                  <span className="font-[family-name:var(--font-figtree)] text-[11px] text-[#999999]">
                    Duration
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[11px] text-[#333333]">
                    {step.duration}
                  </p>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
