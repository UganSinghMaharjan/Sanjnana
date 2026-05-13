import { Fragment } from "react";

const steps = [
  { number: "01", label: "Analysis" },
  { number: "02", label: "Shared Inferences" },
  { number: "03", label: "Joint Strategy" },
  { number: "04", label: "Action Planning" },
  { number: "05", label: "Capacity Building" },
  { number: "06", label: "Evaluation" },
];

export default function OurApproach() {
  return (
    <section
      id="approach"
      className="w-full bg-[#F8FAFC] py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-['Inter'] font-black text-[1.75rem] md:text-[2rem] leading-tight tracking-tight text-[#1E293B]">
            The Methodology
          </h2>
          <div className="w-12 h-0.5 bg-[#0056B3] mx-auto mt-4" />
        </div>

        {/* Steps */}
        <div className="relative w-full flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          {/* Desktop horizontal connector line */}
          <div className="hidden md:block absolute top-6 left-0 w-full h-[1px] bg-[#e6e8ea] -z-10" />

          {steps.map(({ number, label }, index) => (
            <Fragment key={number}>
              <div className="bg-[#F8FAFC] px-4 text-center w-full md:w-auto">
                {/* Circle */}
                <div className="w-12 h-12 rounded-full border border-[#e6e8ea] bg-white flex items-center justify-center mx-auto mb-4">
                  <span className="font-['Inter'] font-bold text-sm text-[#0056B3]">
                    {number}
                  </span>
                </div>

                {/* Label */}
                <h4 className="font-['Inter'] font-bold text-[11px] uppercase tracking-wider text-[#1E293B]">
                  {label}
                </h4>
              </div>

              {/* Mobile vertical connector — between steps only */}
              {index < steps.length - 1 && (
                <div className="md:hidden w-px h-8 bg-[#e6e8ea]" />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
