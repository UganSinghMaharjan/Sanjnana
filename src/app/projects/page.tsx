// src/app/projects/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | SañJñāNā Development",
  description:
    "Explore completed projects by SañJñāNā Development — organizational diagnostics, leadership development, performance frameworks, and more.",
};

const featuredProjects = [
  {
    number: "01",
    client: "Norvic International Hospital Pvt. Ltd.",
    title: "Review and Calibration of Employee Appraisals 2018/19",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9wgQyr23PczjE--8FRu8Z94TpSb0EX2ZmY_1yQuKxZ9I2aB9mwOo4x3hN1ukOnTk-xsMd0dY7x8upZ1TuAIGZ6W0PAHjkpRY71pZQVpCG5H8k8SFxQSmd2O6ktEzzt4AO6gvaOYnERVinOMOFFx8Th4oFPtjEtJt2854ZrGwyfbJys_wAa3JsLxL89CIOH9R-iIOBM7Po9x-wAx6ugQt8y-AN0ZFQZob-uTXnChSUxAM0Om_C2FLk0FM3RpwAWqwEXSMYba80hA",
    imageAspect: "aspect-[4/3]",
    imageLeft: true,
    paragraphs: [
      "This project aimed to review and calibrate the completed appraisal forms of the hospital employees for the year 2018/19.",
      "It covered review of the completed appraisal forms of the hospital employees for the year 2018/19 based on the provisions of the appraisal system that was in place and applying the professional criteria of, among others, consistency, completeness, objectivity, norms- and policy-compliance, and evidence-supportiveness of appraisal and recommendations for calibration by the concerned authority of Norvic in the ratings and the proposed post-appraisal actions with respect to each concerned appraisee.",
      "A review report capturing the experience with the current appraisal practices, the dimensions of improvement requirements, and the principles and approaches for redesigning the system was submitted. Similarly, it designed appraisal templates for various employee categories to do away with the observed deficiencies of the existing appraisal system by incorporating some features of results-based appraisal system.",
    ],
    outcome:
      "Norvic has revised its Employee Appraisal practices in line with the recommendations made.",
  },
  {
    number: "02",
    client: "F1 Soft International Pvt. Ltd.",
    title:
      "Diagnosis of Leadership Roles and Competencies: A Development Framework for Executive Leaders",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbIMPNeG1Q4pOdLcfgsVzPCr1xyeQ4MA4eEpuRc8JhwJCMhczaPk1si7qiJKC1cFCj7ACXUoJfmuFrZfaokx0I430oJm_kqra_f9hAOu1Q2T888BlwYOqjgrbWG_WOG0Yjsv1D189A4hE5MX_QEX21sxukvMmMf050HLFEBwwP_pbAWX9KLlD7h4VeVBs-DEp6hhq4B1VT2yWx4lFYji3BF5KSK3xNHbTTus5I2UJ4NxJuKXfDoYqEjeWprBJvM8EqYVevKyG1Nw",
    imageAspect: "aspect-[4/5]",
    imageLeft: false,
    paragraphs: [
      "The purpose of the project was to review and map critical roles of the leadership core at F1 Soft from the perspective of their significance in determining organizational outcomes, identify competency requirements for effective execution of those roles, and design a short program for their leadership enrichment.",
      "It covered role mapping of the top leadership at F1 Soft based on the documents review and interactions, summarized competency requirements as required by the identified roles as leadership development needs of the target group, designed details of the proposed leadership development program, including learning themes and processes.",
      "A diagnostic report covering executive roles and competency needs was submitted together with a design framework for addressing their development needs and recommendations for their development needs from a long-term perspective.",
    ],
    outcome:
      "F1 Soft proceeded to design a leadership development program based on the results of the diagnostic assessment.",
  },
  {
    number: "03",
    client: "Norvic International Hospital Pvt. Ltd.",
    title: "Organizational Diagnostic Assessment Report",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB88Fr75mglhCnha4fi1du2V5NtPaUglaPpY9DImMLCPUQL9zIWL-LLftKtzUlUqVjviLQPvtzR61qRYcPve6v3fE1yRHCo3g-QM5BFCqEwL4uu9oygLQd2c9fXtHbHtRI3_91BtO1JOIP1xZQU4Jfb8DeCOCG-GB6OLjN6DAM3bb7Cav0g8fyOPfy2MtOAhmMuaH-oI-wFoSdUn36Gl7Xb931T8fyzaLV9IMpVwRlMoyPfZS7tdtEoGzdAxwS_p3eGrcG-dl4Fkg",
    imageAspect: "aspect-[4/3]",
    imageLeft: true,
    paragraphs: [
      "The main objective of this assessment was to provide the Norvic management with an increased understanding of the current functioning of the human resource performance-related management systems and practices from the perspective of their design adequacy and appropriateness as well as delivery competency so as to identify gaps and initiate improvement measures to enhance organizational effectiveness.",
      "It covered four dimensions of organizational functioning viz.: strategy and structure, management systems, human resource systems, and employee perception of the organization which were assessed by reviewing relevant documents and conducting a number of Focus Group Discussions (FGD) and Key Informant Interviews (KII).",
      "A diagnostic report covering assessment of organizational strategy and structure, management systems, human resource systems, and employee perception of the organization and identification of major organizational change programs for addressing the improvement needs was submitted.",
    ],
    outcome:
      "Norvic is in the process of redesigning some of its systems and structures following the diagnostic assessment.",
  },
];

const gridProjects = [
  {
    number: "04",
    client: "Bharosa Hospital Private Limited",
    title: "Designing Performance Frameworks for Front Desk and Nursing Units",
    description:
      "The main objective of this assignment is to design performance parameters of the front desk and nursing units, analyze jobs of the staff of these units, and prepare job descriptions identifying their roles, performance standards, and competencies as an effective framework for improving their performance and managing them effectively.",
    detail:
      "It covers performance structure of the front desk and nursing units (purpose, key result areas, roles and functions, outputs, relationships, processes, and input requirements); performance-focused job description and job specification statements of the identified positions within the target units (the main jobs include: Front desk — receptionist, cashier, and OPD desk receptionist; Nursing: nursing superintendent, emergency nurse, post-op nurse, ward nurse, ICU in-charge, ICU support nurse, lab in-charge, lab technician, radiologist, and physiotherapist); and implementation guidelines and support needs for operationalizing the proposed performance frameworks.",
  },
  {
    number: "05",
    client: "Sana Kisan Development Bank",
    title: "Management Development Programs for Middle and Senior Managers",
    description:
      "A series of targeted Management Development Programs designed for the middle and senior management tiers of Sana Kisan Development Bank. The programs focused on strategic decision-making, change management, and leadership excellence to drive the bank's growth and operational resilience.",
    detail: "",
  },
];

export default function ProjectsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full bg-white pt-20 pb-24 lg:pt-32 lg:pb-40 border-b border-[#e6e8ea] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEaZ3T79OEcw8WZTx2k8CnlxqAIlDnfeAcGtQxTpfe3Hh1EpiyPkRAqNwPfYBoOueCZdDYYe8yXbB3huexEcjxdcevvUmWCNVRZIsy4Ayhx-GqxIat4TnxW40jncds5vXxSKApGxNzZp3GWLJiaiHFo_jPyjO0rP2FhSLGSrmSKWdwfbkb19QFQC0Fkp0mkLq3I1ig4Z1nJUdxrk9SX3p2e2iRV70xU0YY8976oqE1981asGMUrVwNp5hMmKFK3CzdgaQk6akDhg"
            alt=""
            className="w-full h-full object-cover opacity-[0.03] grayscale"
          />
        </div>
        <div className="max-w-[1280px] mx-auto px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 bg-blue-50 text-[#0056B3] font-bold text-[10px] rounded mb-6 tracking-widest uppercase">
              Portfolio
            </span>
            <h1 className="font-['Inter'] font-black text-[2.5rem] md:text-[3rem] leading-tight tracking-tight text-[#1E293B] mb-8">
              Projects
            </h1>
            <p className="text-[#64748B] text-base leading-relaxed">
              Our projects are knowledge services provided to meet the clients'
              knowledge needs and/or activities we carry out to grow internally
              and reach out to our external knowledge stakeholders.
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-['Inter'] font-black text-[2rem] text-[#1E293B] mb-6">
              Completed Projects
            </h2>
            <div className="w-16 h-1 bg-[#0056B3] mx-auto mb-8 rounded-full" />
            <p className="text-[#64748B] text-base leading-relaxed">
              Some recent projects completed by the experts associated with
              SañJñāNā include:
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="pb-24 lg:pb-32 bg-white">
        <div className="max-w-[1280px] mx-auto px-8 space-y-32">
          {featuredProjects.map(
            ({
              number,
              client,
              title,
              image,
              imageAspect,
              imageLeft,
              paragraphs,
              outcome,
            }) => (
              <article
                key={number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
              >
                {/* Image */}
                <div
                  className={`lg:col-span-5 relative ${
                    imageLeft ? "order-2 lg:order-1" : "lg:col-span-5 order-2"
                  }`}
                >
                  <div
                    className={`${imageAspect} rounded-lg overflow-hidden border border-[#e6e8ea] bg-[#f8fafc] shadow-sm`}
                  >
                    <img
                      src={image}
                      alt={title}
                      className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  {/* Number badge */}
                  <div
                    className={`absolute ${
                      imageLeft ? "-bottom-6 -right-6" : "-top-6 -left-6"
                    } w-24 h-24 bg-white border border-[#e6e8ea] rounded-lg items-center justify-center shadow-sm hidden lg:flex`}
                  >
                    <span className="font-['Inter'] font-black text-3xl text-[#0056B3]">
                      {number}
                    </span>
                  </div>
                </div>

                {/* Text */}
                <div
                  className={`lg:col-span-7 space-y-4 ${
                    imageLeft ? "order-1 lg:order-2" : "order-1"
                  }`}
                >
                  <span className="font-['Inter'] text-[10px] font-bold tracking-widest uppercase text-[#0056B3] block">
                    {client}
                  </span>
                  <h3 className="font-['Inter'] font-black text-[1.5rem] text-[#1E293B]">
                    {title}
                  </h3>
                  <div className="space-y-4 text-[#64748B] text-sm leading-relaxed">
                    {paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-blue-50 border border-[#e6e8ea] rounded border-l-4 border-l-[#0056B3]">
                    <p className="font-['Inter'] font-semibold text-[#1E293B] text-sm">
                      {outcome}
                    </p>
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
      </section>

      {/* Grid Projects */}
      <section className="py-24 bg-[#f8fafc] border-t border-[#e6e8ea]">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {gridProjects.map(
              ({ number, client, title, description, detail }) => (
                <div
                  key={number}
                  className="bg-white border border-[#e6e8ea] rounded-lg p-8 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-['Inter'] text-[10px] font-bold tracking-widest uppercase text-[#0056B3]">
                      {client}
                    </span>
                    <span className="font-['Inter'] font-black text-2xl text-[#94A3B8]">
                      {number}
                    </span>
                  </div>
                  <h3 className="font-['Inter'] font-bold text-[#1E293B] text-lg mb-4">
                    {title}
                  </h3>
                  <p className="text-[#64748B] text-sm leading-relaxed mb-3">
                    {description}
                  </p>
                  {detail && (
                    <p className="text-[#64748B] text-xs leading-relaxed">
                      {detail}
                    </p>
                  )}
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
