// src/app/knowledge-services/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knowledge Services | SañJñāNā Development",
  description:
    "Explore SañJñāNā's knowledge services — competency development, professional development, organization development, advisory, analytical, and information services.",
};

const services = [
  {
    code: "COD",
    title: "Competency Development",
    description:
      "This knowledge service focuses on managerial learning, leadership development, and knowledge process for performance enhancement, personal growth, and institution building.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBw4pgqFJdMOHzB-ZmRmBI9nylwAeangOWkDSWxgqr3dVJf9HnAawWB6lN2vbsrewEn1wBPYqEZru6DfCi_83koxlhXZHUzpCn5XTHT3rGjx317zpbeyWOowoW9MjOMVccm_1sO7uWkC1P3gur169wbIyQmoKoF1PGd6-xq50klvfwqQ70VbjBiVSN-X-f34SlZpiw34BVJsQwAR3In4ifRx4QeuZBu8SJ0sEukvTOJOhLtgd5IZKgiiRQu-aHe74Uj-5FzL2GrKg",
    points: [
      "Focused programs on specific managerial, leadership, professional, knowledge, and institutional competencies across various roles in and of organizations.",
      "Short duration (a few hours to a few weeks) intensive learning engagement at a go or staggered.",
      "Learning through institution-based in-person and/or online sessions, structured personal coaching and mentoring, and work-based assignments.",
      "Award of completion certification without evaluation or competency certification after standardized evaluation of learning attainment.",
      "Design and delivery as on-demand or customized (institution-specific) as well as regular or general (theme-specific) programs responsive to critical yet unrealized market needs.",
      "Coverage of the selected managerial, leadership, professional, knowledge serving, and institutional development roles more relevant to personal, functional, institutional, and professional enrichment and growth.",
    ],
    imageRight: true,
  },
  {
    code: "PRD",
    title: "Professional Development",
    description:
      "It focuses on professional knowledge and job skills specific to functional domains in management, leadership, knowledge serving, and institution building.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCMBvw5Mvk_SXUxjmn26XDPizQYPOintbvgmt8xIUh313-B7dVgmmQRh-Lx7aYpke_ckPnfkolhZpXWgZrQEJChoMpd5W68jVdLntvi9d7YFcgBxS_eBd-OihFLZLIwR5zkEN-EjFEOk86eCewp2FTGjqe6oM-mHw2Hv_epVzPrNYLOikqNxicni22EPINZlSybY4LPGgI6s0V39HMNEzvaI8Mw32y9sjOo2mj3FJp8PoUR87Zwi3fR4c_48Q2dP9IQsxc2e6nmHg",
    points: [
      "Hybrid programs combining the basic characteristics of both education and training.",
      "Learning through institution-based in-person and/or online sessions as well as work-based projects.",
      "Targeted at pre-and post-experience levels (preparation for entry into professional roles and enrichment in the existing ones).",
      "150+ net contact hours (equivalent to three credit hours and above) learning modules spanned over three months+ duration.",
      "Award of Professional Certificate and Diploma, preferably recognized by related professional associations or regulatory authorities or industry leaders.",
      "Affiliated to or collaborated with Universities and management colleges for program design, delivery, and certification.",
      "Coverage of the selected management professions (e.g., project, HR, development, marketing, hospital, educational institutions, etc.) and specialist professions.",
    ],
    imageRight: false,
  },
  {
    code: "ORD",
    title: "Organization Development",
    description:
      "It focuses on professional support services for improvements in the functioning of organizations or their components as optimally operating, capable, and effective systems.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCxM3WHj_EhCsfw3hCOYfRIarOyW6NDYXkZb1jJHc-H8FDn0sUD8oCBw4fBOMYEO6EIjuDtg76Tt_n-Ueo3sLz67fPl5gx1-ZcDAjKnsBSA1TSFXQNyh3GhTEVTNfr-ceumwqvlmv0I5ru_P8sXnBt39gCVdqfCgwZ2Z9vqGjzrA6Ict7yhrKfNenjQGKxsF8ZV8tv_StrRkbhgzkfGs0QBME_APp_YQQNSwV1rMpJm3XkVvjBzBeUAUI-tu8zFIBKzPzb74XhkfQ",
    points: [
      "Diagnostic assessments of the target systems for identifying issues to address and selecting improvement needs to work on.",
      "Design of interventions based on diagnostic evidence for correcting dysfunctionalities, redesigning, or renewing systems, innovating new frameworks, and building capacities.",
      "Implementation supports and follow-up services for optimizing results of interventions and transferring skills.",
      "Coverage of organizations across a spectrum of various sizes, sectors, locations, and ownership.",
      "Short to long durations (a few days to several months) intensive on-site engagements.",
      "Design and delivery as solicited services in response to felt organizational needs and proposed services based on observed needs for improvement.",
      "Coverage of management, leadership, knowledge serving, and institution development systems, strategies, policies, structures, processes, culture, and technology.",
    ],
    imageRight: true,
  },
  {
    code: "ADS",
    title: "Advisory Services",
    description:
      "It service focuses on business, governance, development, and knowledge consulting services for improvements in the strategic and operational processes and results of organizations or their components.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB7FF4KHYU4kIiM-4NUUUp6JhOg-rw2zzNo0CPci976Xf8eBha266BrXJZ93AkAyVYyD-Od2XgfSsuIOy-FdhT4hQl-XW54ecBM151ViJ_768ZU_7QkPVgh5_155QuP-wB2DO3ldaGEJqb1WF1jgPDueT_LlDhE-SQ3uhoT0CkDFb8GIKL_yg995cY35l2S4bgKRiCAl2-ZlwhgCcTeYbtf5PHDIJqeSAS4Hnd6hjvXQS-0WxRehJ8xhqAmfEXGG6GQWGRRgSdOwQ",
    points: [
      "Review and evaluation of the target strategies, operations and results for identifying and selecting improvement needs to work on.",
      "Development of improved modalities for strategic and operational processes and results.",
      "Implementation supports and retainership services for optimizing results of improved modalities.",
      "Coverage of organizations across a spectrum of various sizes, sectors, locations, and ownership.",
      "Short to long durations (a few days to several months) intensive on-site engagements.",
      "Design and delivery as solicited services in response to felt organizational needs and proposed services based on observed needs for improvement.",
      "Coverage of operational processes and results across a wide range of business, governance, development, and knowledge operations.",
    ],
    imageRight: false,
  },
  {
    code: "ANS",
    title: "Analytical Services",
    description:
      "It focuses on research services designed to generate, validate, enrich, and revise knowledge about phenomena of importance for individuals, institutions, and society.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuX_bw5iYp6ASbk5duoJH18Mb0oYPF24uqE38hWriFBwGe1loKvMIF8kNCCr1wSoZQgsTFT_J6CzZMSWkew2DZNpRmap8rD4yDiUaascLFTvNDwPIrZEIDD1XVWYxGtaSSobNAhoLo2puaxtfvgNXMpxM7H8GBauXeG-kj6heOGRIFRqN42gCCUoZEnd3EGv5eort5mG46daXDvJkNcZq2irRwKU08guQSYis0FecFELUNDg5Er_ARdllX5gGS9sP2KVsEYyej8A",
    points: [
      "Intended as policy, programmatic, capacity building, and knowledge development inputs as well as for general public awareness.",
      "Focus on organizational, management, leadership, behavioral, social, and intellectual issues influencing the public, corporate, and development discourses, policies, and actions.",
      "Adoption of an inquiring approach of data gathering, data analysis, inferences drawing, and implications identification using advanced techniques and procedures.",
      "Design and delivery as solicited services and proposed services for evidence-based and informed policies, programs, and practices.",
      "Short to long durations (a few weeks to several months) intensive field and documentary investigations.",
      "Coverage of a wide range of systematic investigations including policy, applied, and action research; evaluation and feasibility study; fact-finding, opinion, and status survey.",
    ],
    imageRight: true,
  },
  {
    code: "INS",
    title: "Information Services",
    description:
      "This knowledge service focuses on specialized services for documenting and disseminating relevant, valid, and refined information, innovative thoughts, and processed data about the relevant domains for further processing by the needy users.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_fnS5g6V-b7DLVXIQrGJUssK5UBMtYQf4mgDxT10jYd6KoPqz8sOmkciAY5TZGnOTds8eVg76pnVz93j3mLFsd57zdhsuEbL6kH86qDM-zaZI_6wfUugrbGxIjsurjuWZUUU8TOUzkvqM_kgEK1JSDtWnpQAU6iuEmrD_DZDRWrvif4LEGf9nQ0pHEMEAMaGljDFH3pBzlOFB-PheoNK5SBFUhyX_kd06BdYrzuJMKzX6kcuJpEDEydfONvu3hWiYtxfrkJ6Cdw",
    points: [
      "Intended for institutional memory, the client uses, public awareness, and knowledge acquisition and accumulation.",
      "Design and delivery as solicited services to specific organizations and periodic or occasional services to general users.",
      "Organization of online and in-person seminars, discussion fora, talk programs, sharing and networking meetings, and professional platforms.",
      "Preparation of customized documents for the specific client and regular publications (e.g., newsletters, occasional papers, journals, research notes, concept papers, reflective notes, management notes, handbooks, manuals, and books, etc.).",
      "One-time to regular publications and interactive sessions.",
    ],
    imageRight: false,
  },
];

export default function KnowledgeServicesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="w-full bg-white py-20 border-b border-[#e6e8ea]">
        <div className="max-w-[1280px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 pr-0 lg:pr-12">
            <h1 className="font-['Inter'] font-black text-[2rem] md:text-[2.5rem] leading-tight tracking-tight text-[#0056B3] mb-6">
              Knowledge Services
            </h1>
            <p className="text-[#64748B] text-sm leading-relaxed">
              As a knowledge institution, our primary role is serving with
              knowledge — generating knowledge, making it available, and helping
              in its use. It helps individuals and institutions get, apply,
              refine, and document knowledge to address issues, solve problems,
              and enrich experiences. From the point of view of knowledge around
              individual and institutional needs, such services may take various
              forms.
            </p>
          </div>
          <div className="lg:col-span-5 h-[500px] bg-[#f8fafc] rounded-xl overflow-hidden border border-[#e6e8ea]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFfA0JXIsPhvJx_VjEBkcNawSrFV5Iykj87iMpPo_uIcGbGLwJOB1U59mxx7PsYJFPFDRikRti2u2JF6zf6pQzeRnDKdN20MJLyyWPGivsWRuQDEs__fXpEDm8BmCxWgwW9oKSjFSdFNbrTn3X4c00WyE8bsD7dPwSSlqtPdDPW_2ccB5sTt0pw4M5r5SDGQTGFyOfJnxekNiIFOY_PGTCKabG5dGrxKBrIuUb6UuBjrHG-RxnglVXHc_4iuNgrmrR9NTHRdzZjQ"
              alt="Knowledge Services"
              className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* Service Sections */}
      {services.map(
        ({ code, title, description, image, points, imageRight }, index) => (
          <section
            key={code}
            className={`w-full py-24 px-8 border-b border-[#e6e8ea] ${
              index % 2 === 0 ? "bg-white" : "bg-[#f8fafc]"
            }`}
          >
            <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Text */}
              <div
                className={`space-y-6 ${
                  imageRight ? "order-1" : "order-2 lg:order-2"
                }`}
              >
                {/* Code badge */}
                <p className="font-['Inter'] text-[10px] font-bold tracking-widest uppercase text-[#0056B3]">
                  {code}
                </p>
                <h2 className="font-['Inter'] font-black text-[1.75rem] text-[#0056B3]">
                  {title}
                </h2>
                <p className="text-[#1E293B] text-sm leading-relaxed">
                  {description}
                </p>
                <ul className="space-y-3 text-[#64748B] text-sm leading-relaxed list-disc pl-5">
                  {points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>

              {/* Image */}
              <div
                className={`${imageRight ? "order-2" : "order-1 lg:order-1"}`}
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#e6e8ea]">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
            </div>
          </section>
        ),
      )}
    </main>
  );
}
