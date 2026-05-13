// src/components/HeroSection.tsx

import Link from "next/link";

export default function HeroSection() {
  return (
    <>
      <section className="relative w-full min-h-[870px] flex items-center bg-[#F8FAFC] border-b border-[#e6e8ea] overflow-hidden">
        {/* Background Image — right half */}
        <div className="absolute inset-y-0 right-0 z-0 hidden md:block w-1/2">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSQ8rMw1dwbONkQ-PG2NV0Bk59fFsx_opjPi5TSXBtS0ysbzm-9P91NWD7lXO-oEyMY-XR2hJNvtsKIiYKfvjg_PkprsmmJfo5wNOpn-lt0Q67_b2Yl6g2TIInXczvWkRBpXm3ZC6Txh50WY5Dwolw2qMI9j5u_OcAghliHXxrZhvdGzntNcmoj_mURtkbV3jjJml0wNdCHc_CN1ucoiVvZORQ1klntFYCd_C7YRthxq0RaXk25U9iwJSJrFWtaBOP1718eeX3ng"
            alt="Corporate Architecture"
            className="w-full h-full object-cover object-center grayscale opacity-80"
          />
          {/* Fade gradient from left */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="w-full max-w-[1280px] mx-auto px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 py-24">
          <div className="md:col-span-8 lg:col-span-7 flex flex-col justify-center">
            {/* Accent bar */}
            <div className="w-16 h-1 bg-[#0056B3] mb-6" />

            {/* Headline */}
            <h1 className="font-['Inter'] font-black text-[2.75rem] md:text-[3.5rem] leading-[1.1] tracking-tight text-[#1E293B] mb-6">
              Strengthening Institutions.
              <br />
              Advancing Leadership.
              <br />
              Transforming Potential.
            </h1>

            {/* Subtext */}
            <p className="font-['Inter'] text-lg text-[#64748B] max-w-2xl mb-10 leading-relaxed">
              We provide crystallized, evidence-based knowledge services to
              bridge the gap between underperforming institutions and
              transformative development.
            </p>

            {/* CTA */}
            <div>
              <Link
                href="#services"
                className="inline-flex items-center justify-center bg-[#0056B3] text-white px-8 py-4 font-['Inter'] font-bold uppercase tracking-widest text-[11px] hover:bg-[#1E293B] transition-colors duration-300 border border-[#0056B3] gap-2"
              >
                Explore Our Knowledge Services
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section
        id="philosophy"
        className="w-full bg-[#F8FAFC] py-20 border-b border-[#e6e8ea]"
      >
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left — heading */}
            <div className="lg:col-span-4">
              <h2 className="font-['Inter'] font-black text-[1.75rem] md:text-[2rem] leading-tight tracking-tight text-[#1E293B]">
                The Knowledge Gap
              </h2>
              <div className="w-8 h-0.5 bg-[#0056B3] mt-4" />
            </div>

            {/* Right — body copy */}
            <div className="lg:col-span-8">
              <p className="font-['Inter'] text-lg text-[#64748B] leading-relaxed mb-6">
                Societal transformation is consistently hindered by a critical
                duality: underwhelming knowledge application and
                under-delivering leadership. At SañJñāNā, we recognize that raw
                data is insufficient. True progress requires synthesized
                insights translated into rigorous structural action.
              </p>
              <p className="font-['Inter'] text-lg font-semibold text-[#0056B3] leading-relaxed">
                Our Mission: From Knowledge to Action.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
