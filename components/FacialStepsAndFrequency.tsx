
"use client";

import { useState } from "react";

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
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  return (
    <section className="bg-white px-5 py-9 md:px-9 md:py-16 lg:px-12">
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="mb-4 border-b border-[#E5EAE5] pb-3 md:mb-6 md:pb-4">
          <h2 className="font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase tracking-[0.04em] text-[#222222] md:text-[15px]">
            Your Facial Step by Step
          </h2>
        </div>

        {/* Steps */}
        <div>
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`py-4 md:grid md:grid-cols-[35px_1fr] md:gap-5 md:py-6 lg:py-7 ${
                index !== steps.length - 1
                  ? "border-b border-[#E8E8E8]"
                  : ""
              }`}
            >
              {/* MOBILE STEP HEADER */}
              <button
                type="button"
                onClick={() =>
                  setExpandedStep(
                    expandedStep === index ? null : index
                  )
                }
                aria-expanded={expandedStep === index}
                className="flex w-full items-center gap-3 text-left md:hidden"
              >
                <span className="font-[family-name:var(--font-figtree)] text-[13px] text-[#888888]">
                  {step.number}
                </span>

                <span className="flex-1 font-[family-name:var(--font-figtree)] text-[13px] font-medium uppercase tracking-[0.03em] text-[#222222]">
                  {step.title}
                </span>

                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#DDE5DE] text-[#286B4B]">
                  {expandedStep === index ? (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M2 6H10"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M6 2V10M2 6H10"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  )}
                </span>
              </button>

              {/* MOBILE EXPANDED CONTENT */}
              {expandedStep === index && (
                <div className="mt-4 grid grid-cols-[75px_1fr] gap-x-3 gap-y-3 pl-7 md:hidden">

                  <span className="font-[family-name:var(--font-figtree)] text-[12px] text-[#999999]">
                    What we do
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.6] text-[#333333]">
                    {step.whatWeDo}
                  </p>

                  <span className="font-[family-name:var(--font-figtree)] text-[12px] text-[#999999]">
                    Why it matters
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[13px] leading-[1.6] text-[#333333]">
                    {step.whyItMatters}
                  </p>

                  <span className="font-[family-name:var(--font-figtree)] text-[12px] text-[#999999]">
                    Duration
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[13px] text-[#333333]">
                    {step.duration}
                  </p>

                </div>
              )}

              {/* DESKTOP STEP NUMBER */}
              <div className="hidden md:block">
                <span className="font-[family-name:var(--font-figtree)] text-[15px] text-[#777777]">
                  {step.number}
                </span>
              </div>

              {/* DESKTOP STEP CONTENT */}
              <div className="hidden md:block">
                <h3 className="mb-4 font-[family-name:var(--font-figtree)] text-[15px] font-medium uppercase text-[#222222]">
                  {step.title}
                </h3>

                <div className="grid grid-cols-[105px_1fr] gap-x-4 gap-y-3">

                  <span className="font-[family-name:var(--font-figtree)] text-[15px] text-[#999999]">
                    What we do
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[15px] leading-[1.6] text-[#333333]">
                    {step.whatWeDo}
                  </p>

                  <span className="font-[family-name:var(--font-figtree)] text-[15px] text-[#999999]">
                    Why it matters
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[15px] leading-[1.6] text-[#333333]">
                    {step.whyItMatters}
                  </p>

                  <span className="font-[family-name:var(--font-figtree)] text-[15px] text-[#999999]">
                    Duration
                  </span>

                  <p className="font-[family-name:var(--font-figtree)] text-[15px] text-[#333333]">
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
