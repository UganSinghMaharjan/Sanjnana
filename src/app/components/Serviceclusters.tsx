// src/components/ServiceClusters.tsx
import { MdArchitecture, MdDesignServices } from "react-icons/md";
import { SiLinuxprofessionalinstitute } from "react-icons/si";
import { GoOrganization } from "react-icons/go";
import { IoMdAnalytics } from "react-icons/io";
import { IoNewspaperOutline } from "react-icons/io5";

const services = [
  {
    icon: MdArchitecture,
    title: "Competency Development",
    code: "COD",
    description:
      "Structuring foundational skills and capabilities required to drive institutional excellence and operational efficiency.",
  },
  {
    icon: SiLinuxprofessionalinstitute,
    title: "Professional Development",
    code: "PRD",
    description:
      "Elevating individual leadership acumen and specialized expertise to navigate complex organizational challenges.",
  },
  {
    icon: GoOrganization,
    title: "Organization Development",
    code: "ORD",
    description:
      "Redesigning macro-structures, culture, and processes to ensure long-term resilience and adaptability.",
  },
  {
    icon: MdDesignServices,
    title: "Advisory Services",
    code: "ADS",
    description:
      "Strategic counsel for executive leadership, offering high-stakes guidance rooted in empirical evidence.",
  },
  {
    icon: IoMdAnalytics,
    title: "Analytical Services",
    code: "ANS",
    description:
      "Rigorous diagnostic assessments, data modeling, and performance metrics to inform critical decision-making.",
  },
  {
    icon: IoNewspaperOutline,
    title: "Information Services",
    code: "INS",
    description:
      "Curating, structuring, and deploying institutional knowledge capital to create proprietary competitive advantages.",
  },
];

export default function ServiceClusters() {
  return (
    <section
      id="services"
      className="w-full bg-white py-20 border-y border-[#e6e8ea]"
    >
      <div className="max-w-[1280px] mx-auto px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="font-['Inter'] font-black text-[1.75rem] md:text-[2rem] leading-tight tracking-tight text-[#1E293B]">
            Service Clusters
          </h2>
          <p className="font-['Inter'] text-base text-[#64748B] mt-2">
            Architectural precision in capability building.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, code, description }) => (
            <div
              key={code}
              className="bg-white border border-[#e6e8ea] p-8 hover:border-[#94A3B8] transition-colors duration-300 group flex flex-col h-full"
            >
              {/* Icon */}
              <div className="mb-6 text-[#94A3B8] group-hover:text-[#0056B3] transition-colors duration-300">
                <Icon className="text-4xl" />
              </div>

              {/* Title */}
              <h3 className="font-['Inter'] font-bold text-[1.1rem] text-[#1E293B] mb-1">
                {title}
              </h3>

              {/* Code badge */}
              <p className="font-['Inter'] text-[10px] font-bold tracking-widest uppercase text-[#0056B3] mb-4">
                {code}
              </p>

              {/* Description */}
              <p className="font-['Inter'] text-sm text-[#64748B] leading-relaxed flex-grow">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
