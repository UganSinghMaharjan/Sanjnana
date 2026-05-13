// src/components/ProvenImpact.tsx

import Link from "next/link";
import { MdAccountTree, MdHealthAndSafety } from "react-icons/md";

const caseStudies = [
  {
    icon: MdAccountTree,
    sector: "Financial Technology Sector",
    title: "Leadership Framework for F1 Soft International",
    description:
      "Conducted a rigorous analysis of existing management structures, leading to the deployment of a robust leadership competency framework.",
    outcome: "Revised appraisal practices implemented organization-wide.",
  },
  {
    icon: MdHealthAndSafety,
    sector: "Healthcare Sector",
    title:
      "Organizational Diagnostic Assessment for Norvic International Hospital",
    description:
      "Executed a comprehensive organizational diagnostic to identify critical gaps in clinical and administrative alignment.",
    outcome: "Established new leadership frameworks and operational protocols.",
  },
];

export default function ProvenImpact() {
  return (
    <>
      {/* ── Proven Impact ── */}
      <section
        id="impact"
        className="w-full bg-white py-20 border-t border-[#e6e8ea]"
      >
        <div className="max-w-[1280px] mx-auto px-8">
          {/* Header */}
          <div className="mb-12">
            <h2 className="font-['Inter'] font-black text-[1.75rem] md:text-[2rem] leading-tight tracking-tight text-[#1E293B]">
              Proven Impact
            </h2>
          </div>

          {/* Case Study Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.map(
              ({ icon: Icon, sector, title, description, outcome }) => (
                <div
                  key={title}
                  className="border-t-4 border-t-[#0056B3] border-x border-b border-[#e6e8ea] bg-white p-10 relative group overflow-hidden flex flex-col"
                >
                  {/* Background icon */}
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                    <Icon className="text-8xl" />
                  </div>

                  {/* Sector */}
                  <p className="font-['Inter'] font-bold text-[10px] text-[#0056B3] uppercase tracking-widest mb-6">
                    {sector}
                  </p>

                  {/* Title */}
                  <h3 className="font-['Inter'] font-bold text-[1.1rem] text-[#1E293B] mb-4 leading-snug">
                    {title}
                  </h3>

                  {/* Description */}
                  <p className="font-['Inter'] text-sm text-[#64748B] leading-relaxed mb-6 flex-grow">
                    {description}
                  </p>

                  {/* Outcome */}
                  <div className="mt-auto border-t border-[#e6e8ea] pt-4 flex items-start justify-between gap-4">
                    <span className="font-['Inter'] font-bold text-sm text-[#1E293B] shrink-0">
                      Outcome:
                    </span>
                    <span className="font-['Inter'] text-sm text-[#64748B] text-right">
                      {outcome}
                    </span>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ── Knowledge Capital ── */}
      <section
        id="resources"
        className="w-full bg-[#F8FAFC] py-20 border-t border-[#e6e8ea]"
      >
        <div className="max-w-[1280px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <h2 className="font-['Inter'] font-black text-[1.75rem] md:text-[2rem] leading-tight tracking-tight text-[#1E293B] mb-6">
              Knowledge Capital
            </h2>
            <p className="font-['Inter'] text-lg text-[#64748B] leading-relaxed mb-4">
              Our most critical asset is our intellectual infrastructure. We
              deploy specialized teams comprised of subject matter experts,
              backed by robust technological frameworks and decades of
              collective strategic experience.
            </p>
            <p className="font-['Inter'] text-base text-[#64748B] leading-relaxed">
              We do not offer generic advice. We offer structural precision
              engineered by specialists.
            </p>
            <Link
              href="#team"
              className="inline-flex items-center justify-center border-2 border-[#1E293B] text-[#1E293B] px-8 py-4 font-['Inter'] font-bold uppercase tracking-widest text-[11px] hover:bg-[#e6e8ea] transition-colors duration-300 mt-10"
            >
              Meet Our Specialists
            </Link>
          </div>

          {/* Right — image */}
          <div className="h-64 lg:h-96 w-full border border-[#e6e8ea] relative overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEriFktUSLhvQZv5LhqiFeWnD5sCYV9p6P5vIIlUVJJWmqKX0nMystxPrBAsdfjTuvWUQ6FvIAQ8_sqXRSESSy3owC4D2yIz7CfuLD4VSKzOA2Kfn-8algO_8gYCuAMf2n8HK3JDnp-0Jt5m5qWKWty8AalZYwvVJzkf77l4ms3KA3nXK6b_N0dPns5m1r-7wsYBGWQn4s4UBVZ893fhkZO1aZcvlkYOEk1bY-HRikfQgQwwkf9wvvUtOoeLs436ghTaWHI5GdxA"
              alt="Knowledge Capital"
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-90"
            />
            {/* Blue tint overlay */}
            <div className="absolute inset-0 bg-[#0056B3] mix-blend-multiply opacity-20" />
          </div>
        </div>
      </section>
    </>
  );
}
