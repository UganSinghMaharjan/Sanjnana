import type { Metadata } from "next";
import {
  MdAccountTree,
  MdTrendingUp,
  MdSettingsApplications,
  MdAccountBalance,
  MdCheckCircle,
  MdArrowRight,
  MdCall,
  MdMail,
} from "react-icons/md";

export const metadata: Metadata = {
  title: "About Us | SañJñāNā Development",
  description:
    "Learn about SañJñāNā Development Pvt. Ltd. — our mission, team, principles, and approaches.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="w-full bg-white py-20 border-b border-[#e6e8ea]">
        <div className="max-w-[1280px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 pr-0 lg:pr-12">
            <span className="inline-block bg-blue-50 text-[#0056B3] font-bold text-[10px] px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
              Overview
            </span>
            <h1 className="font-['Inter'] font-black text-[2rem] md:text-[2.5rem] leading-tight tracking-tight text-[#1E293B] mb-6">
              Advancing Transformative Perspectives &amp; Power
            </h1>
            <div className="space-y-4 text-[#64748B] text-sm leading-relaxed">
              <p>
                SañJñāNā Development Pvt. Ltd. (SañJñāNā) aims to strengthen
                institutions, knowledge, and leadership by advancing
                transformative perspectives, power, and potential of individuals
                and organizations through crystallized and evidence-based
                knowledge services.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  Develops human resource competencies through result-oriented
                  training, education, and various individual and organizational
                  capacity development interventions.
                </li>
                <li>
                  Engages in policy, applied, and action research and analysis,
                  while promoting evidence-based policy-making, decision-making,
                  and action through advocacy, dialogue, and dissemination of
                  results.
                </li>
                <li>
                  Provides practical management advisory services to enhance
                  institutional capacity and effectiveness.
                </li>
                <li>
                  Partners and networks with like-minded institutions to pursue
                  a common agenda based on mutual interests.
                </li>
              </ul>
              <blockquote className="text-[#0056B3] font-semibold border-l-4 border-[#0056B3] pl-4 py-2 mt-4">
                Strengthens institutions, knowledge, and leadership to advance
                transformative perspectives, power, and potential in society
                through crystallized and evidence-based knowledge services.
              </blockquote>
            </div>
          </div>
          <div className="lg:col-span-5 h-[500px] bg-[#f8fafc] rounded-xl overflow-hidden border border-[#e6e8ea]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcTslmyUw3E7lcF0t3SPERZ1Re2n8ccR-caUs3Ffu-BZrXg5e19gSfoSRRhWh_fbmwUBPJbb0NaFij5fEHm_gYJTn4f2AfBIUN8iIXoNSYQNekv8q4DTaU0WQXNqAaEsODlnyyd3OGgVLFNjsxXk2COrSTlA7jq25MONGUOh2FJGxewThasJ3lVnzp_I7nh3Y3rqWFV5lnYU0OaWvZ5g-OAoCYenf1yL6j_qHQ4Dlm0cs-NooPG_m089kGL4Xt-ssLoSekUku0Tw"
              alt="Corporate building"
              className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* Who Are We */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-[800px] mx-auto">
          <h2 className="font-['Inter'] font-black text-[2rem] text-[#1E293B] mb-8 text-center">
            Who Are We?
          </h2>
          <div className="space-y-6 text-[#64748B] text-sm leading-relaxed">
            <p>
              SañJñāNā is a team of knowledge professionals dedicated to
              developing institutions, knowledge, and leadership. Our mission is
              to strengthen institutions, knowledge, and leadership by advancing
              transformative perspectives, power, and potential within society
              through crystallized and evidence-based knowledge services.
            </p>
            <p>
              At the core of our operations is the belief that many societal
              problems stem from dysfunctions within our institutions,
              knowledge, and leadership. For the most part, institutions are
              underperforming, leadership under-delivering, and knowledge
              underwhelming. Addressing these issues is essential for achieving
              developmental transformation.
            </p>
            <p>
              SañJñāNā recognizes the critical need for knowledge-based
              professional support to ensure the sustained and transformative
              development of institutions and leadership. Our services are
              designed to bridge the existing gaps through diagnostic
              assessments and targeted development interventions.
            </p>
            <p>
              Our services encompass a wide range, from knowledge generation to
              dissemination and facilitation for practical application, aimed at
              achieving the intended change. We cater to the knowledge needs of
              corporate, non-governmental, social, public, and academic sectors.
            </p>
          </div>
        </div>
      </section>

      {/* How Are We Organized */}
      <section className="py-20 px-8 bg-[#f8fafc] border-y border-[#e6e8ea]">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-['Inter'] font-black text-[2rem] text-[#0056B3]">
              How Are We Organized?
            </h2>
            <p className="text-[#64748B] text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
              A Board of Directors governs the institution, setting strategic
              direction, framing policies, and overseeing management. A
              Management Team carries out our institutional functioning and
              programmatic operations. We operate with a system of four service
              clusters, each one looked after by a professional representing the
              Management Team.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MdAccountTree, label: "Programming" },
              {
                icon: MdTrendingUp,
                label: "Business Development / Marketing",
              },
              { icon: MdSettingsApplications, label: "Operations" },
              {
                icon: MdAccountBalance,
                label: "Finance and Management Services",
              },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-white p-8 rounded-xl border border-[#e6e8ea] hover:border-[#0056B3] transition-colors group"
              >
                <Icon className="text-4xl text-[#0056B3] mb-4 block group-hover:scale-110 transition-transform" />
                <h3 className="font-['Inter'] font-bold text-[#1E293B] text-base">
                  {label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Principles */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-['Inter'] font-black text-[2rem] text-[#1E293B] mb-2 border-b pb-4 border-[#e6e8ea]">
            Service Principles
          </h2>
          <p className="text-[#64748B] text-sm mb-8">
            In delivering its services, SañJñāNā is guided by the following
            basic principles:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Result focus",
                desc: "producing outcome and creating impact",
              },
              {
                title: "Excellence",
                desc: "pursuing and convincing for high quality",
              },
              {
                title: "Client satisfaction",
                desc: "giving the desired and deserving services",
              },
              {
                title: "Change orientation",
                desc: "preparing for innovative solutions",
              },
              {
                title: "Values driven",
                desc: "promoting and practicing developmental values",
              },
              {
                title: "Sustainable capability",
                desc: "developing capability in a sustainable manner",
              },
            ].map(({ title, desc }) => (
              <li
                key={title}
                className="flex items-start gap-3 bg-[#f8fafc] p-4 rounded-lg border border-[#e6e8ea]"
              >
                <MdCheckCircle className="text-[#0056B3] mt-1 text-xl shrink-0" />
                <div>
                  <strong className="font-['Inter'] font-bold text-[#1E293B] text-sm block">
                    {title}
                  </strong>
                  <p className="text-[#64748B] text-xs mt-1">({desc})</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our Approaches */}
      <section className="py-24 px-8 bg-[#f8fafc] border-t border-[#e6e8ea]">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-['Inter'] font-black text-[2rem] text-[#1E293B] mb-2 border-b pb-4 border-[#e6e8ea]">
            Our Approaches
          </h2>
          <p className="text-[#64748B] text-sm mb-12 max-w-3xl leading-relaxed">
            In providing knowledge services, SañJñāNā employs a
            knowledge-to-action process that includes critical analysis, shared
            inferences, joint strategy framing, action planning, capacity
            building for implementation, evaluation of results, and follow-ups
            for reinforcement.
          </p>
          <div className="max-w-[800px] mx-auto">
            <div className="space-y-12 relative before:absolute before:inset-y-0 before:left-3 before:w-px before:bg-[#e6e8ea]">
              {[
                {
                  title: "Collaboration and participation",
                  desc: "Engaging clients in identifying and defining their needs, as well as developing strategies to address those needs in their best interest.",
                },
                {
                  title: "Analysis and data-based",
                  desc: "Collecting and analyzing relevant data related to a phenomenon, understanding it, drawing logical conclusions, and responding appropriately.",
                },
                {
                  title: "Integration",
                  desc: "Offering a comprehensive package of services that includes diagnosis, design, execution, evaluation, and follow-up.",
                },
                {
                  title: "Co-learning",
                  desc: "Creating processes and opportunities for mutual learning among all participants.",
                },
              ].map(({ title, desc }) => (
                <div key={title} className="relative pl-12">
                  <span className="absolute left-0 top-1 w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center border-2 border-white z-10">
                    <span className="w-2 h-2 bg-[#0056B3] rounded-full" />
                  </span>
                  <strong className="font-['Inter'] font-bold text-[#1E293B] text-base block mb-1">
                    {title}
                  </strong>
                  <p className="text-[#64748B] text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 px-8 bg-[#1E293B] text-white">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="font-['Inter'] font-black text-[2rem] mb-4">
                What Are Our Resources?
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                What distinguishes SañJñāNā is the wealth of knowledge resources
                it embodies, stemming from the expertise and experience of its
                professionals.
              </p>
            </div>
            <div className="lg:col-span-2 bg-white/5 rounded-xl p-8 lg:p-12 border border-white/10">
              <h3 className="font-['Inter'] font-bold text-lg mb-6 border-b border-white/10 pb-4">
                The core institutional resources include:
              </h3>
              <ul className="space-y-4 text-sm text-slate-300 leading-relaxed">
                {[
                  "Extensive and refined experience in providing knowledge services to a diverse range of organizations.",
                  "Strong governance and leadership from experienced and accomplished practitioners in the field.",
                  "A skilled core team of professionals with both practical and academic backgrounds.",
                  "Well-developed technological infrastructure, along with support systems for knowledge services.",
                  "A network of associate subject specialists and practitioners experienced in management, leadership, and organizational development.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <MdArrowRight className="text-[#0056B3] text-xl flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 px-8 bg-[#f8fafc]">
        <div className="max-w-[1280px] mx-auto text-center">
          <h2 className="font-['Inter'] font-black text-[2rem] text-[#0056B3] mb-12">
            Leadership Team
          </h2>
          <div className="inline-block text-left">
            <div className="bg-white rounded-xl overflow-hidden border border-[#e6e8ea] w-72 mx-auto hover:shadow-lg transition-shadow duration-300">
              <div className="h-80 w-full bg-[#f1f5f9] relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFNCn3lI_0spNePuw257gsE3B4Z494tDXbcv4CTXtJtJQK4wjGW2cCQjnqPdgXx-EwzEXXMlhggEItyLzfnakFJQAZjjw3CgXeqJE-78zbdKEoQWvIqFI_y3Ymaq0lI0BZRUHuChQRR_Ms6PUAvlrmkFSugZr9DX33n8SGj8j7V3rKZjBFUXdSt-YgXOLYePQtm9XK7m51Tm5Ojcl1ZFvu4Sf6S8pDo0O2C826xeOzOgMMB9FKmgggggubsFtsnrqRT2j9V_WOmA"
                  alt="Executive Director"
                  className="w-full h-full object-cover grayscale opacity-90"
                />
              </div>
              <div className="p-6 text-center border-t border-[#e6e8ea]">
                <h3 className="font-['Inter'] font-bold text-[#1E293B]">
                  Dr. Management Professional
                </h3>
                <p className="text-[10px] font-bold tracking-widest uppercase text-[#0056B3] mt-2">
                  Executive Director
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 px-8 bg-white border-t border-[#e6e8ea]">
        <div className="max-w-[600px] mx-auto">
          <h2 className="font-['Inter'] font-black text-[2rem] text-[#0056B3] text-center mb-12">
            Contact
          </h2>
          <div className="bg-[#f8fafc] p-8 rounded-xl border border-[#e6e8ea]">
            <h3 className="font-['Inter'] font-bold text-[#1E293B] text-lg mb-2">
              Ms Ritu Goyal
            </h3>
            <div className="space-y-3 text-sm text-[#64748B]">
              <p className="font-bold text-[#1E293B]">
                SañJñāNā Development Pvt. Ltd.
              </p>
              <p>
                Devtec House,
                <br />
                87 Nachghar Galli, Jyatha, Kathmandu, Nepal
              </p>
              <div className="flex flex-col sm:flex-row sm:gap-8 pt-6 mt-6 border-t border-[#e6e8ea]">
                <p className="flex items-center gap-2">
                  <MdCall className="text-[#0056B3] text-xl" />
                  <span>Tel: 977-…………..</span>
                </p>
                <p className="flex items-center gap-2">
                  <MdMail className="text-[#0056B3] text-xl" />
                  <span>Email: [pending]</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
