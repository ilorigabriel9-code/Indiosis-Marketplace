import React from 'react';
import {
  GraduationCap,
  Award,
  Cpu,
  Globe2,
  FileDown,
  MapPin
} from 'lucide-react';
import { AmbientGlobeBadge } from '../components/AmbientGlobeBadge';

interface AboutPageProps {
  onOpenCV: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenCV }) => {
  const education = [
    {
      institution: 'University of Lagos, Nigeria',
      degree: "Bachelor's Degree in Biology Education",
      years: '2020 – 2026',
      status: 'Completed',
      notes: 'Rigorous grounding in biological hierarchy, cell biology, organismal morphology, physiological metabolism, and ecological food web dynamics.'
    }
  ];

  const professionalCourses = [
    {
      provider: 'Smartan House — SmartanVarsity',
      course: 'Industrial Proficiency Development Course',
      period: 'July – October 2026',
      summary: 'Applied industrial practices, manufacturing workflows, and cross-functional operational excellence.'
    },
    {
      provider: 'edX / Delft University of Technology',
      course: 'Circular Economy: An Introduction',
      period: 'Specialized Track',
      summary: 'Principles of regenerative systems, material cascades, closed-loop value propositions, and reverse supply chains.'
    },
    {
      provider: 'edX',
      course: 'Sustainable Packaging in a Circular Economy',
      period: 'Specialized Track',
      summary: 'Evaluation of bio-plastics, mono-materials, chemical recyclability, and de-packaging infrastructure.'
    },
    {
      provider: 'EKI Academy',
      course: 'Climate Change Essentials for Corporates',
      period: 'Professional Development',
      summary: 'GHG protocol accounting (Scopes 1, 2, and 3), SBTi corporate decarbonization, and ESG disclosure standards.'
    },
    {
      provider: 'UN Climate Change e-learning',
      course: 'Mastering International Climate Negotiations',
      period: 'Multilateral Diploma',
      summary: 'Diplomatic structure of UNFCCC, treaty protocols, Paris Agreement mechanisms, and loss-and-damage negotiations.'
    },
    {
      provider: 'UN Climate Change e-learning',
      course: 'A Participant Guide of the UN Climate Change Process',
      period: 'Diplomatic Process Track',
      summary: 'Nationally Determined Contributions (NDCs), transparency frameworks, and intergovernmental procedural mechanics.'
    }
  ];

  const capabilities = [
    'Independent research and literature synthesis',
    'Problem framing and comparative analysis',
    'Systems thinking and system-boundary exploration',
    'Circular economy and resource-flow analysis',
    'Industrial symbiosis and industrial ecology concepts',
    'Sustainability assessment and resource-efficiency thinking',
    'Product concept development and MVP scoping',
    'User journeys, workflows, and digital platform conceptualization',
    'AI-assisted product development',
    'Software & modeling tools: Notion, Zotero, spreadsheet modeling, Vensim, and Stella'
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-16 space-y-20">
      {/* 1. Profile Header & Biography with Real Uploaded Portrait */}
      <section className="space-y-8">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[#263B30] dark:text-[#C2D77A]">
          <AmbientGlobeBadge size={22} showPing={true} />
          <span className="font-semibold">Lagos, Nigeria</span>
          <span aria-hidden="true" className="text-[#C77B5B]">·</span>
          <span>Researcher & Systems Thinker</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight leading-tight">
          Learning to see the systems behind the problems.
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-2">
          {/* Portrait on Left or Floating Column */}
          <div className="md:col-span-4 order-last md:order-first">
            <div className="rounded-sm overflow-hidden border border-[#252923]/15 dark:border-[#F5F3EA]/15 bg-[#ECE9DD] dark:bg-[#1E2B22] p-3 shadow-sm">
              <div className="aspect-[3/4] overflow-hidden rounded-xs bg-[#F5F3EA] dark:bg-[#17211B]">
                <img
                  src="/assets/aistudio/Ilori-Toluwa_3f6c5aa0.png"
                  alt="Ilori Toluwa portrait"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter grayscale contrast-105"
                />
              </div>
              <div className="pt-2 text-center text-xs">
                <span className="font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">Ilori Toluwa</span>
                <span className="text-[11px] text-[#252923]/60 dark:text-[#F5F3EA]/60 block mt-0.5">Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          {/* First-person Biography */}
          <div className="md:col-span-8 space-y-4 text-base sm:text-lg text-[#252923]/90 dark:text-[#F5F3EA]/90 leading-relaxed font-sans">
            <p>
              I am Ilori Toluwa, an emerging sustainability researcher and systems thinker based in Lagos, Nigeria.
            </p>
            <p>
              My background in Biology Education informs my interest in the relationship between living systems and human development. Through independent research, systems mapping, and product exploration, I investigate how materials, industries, supply chains, and economic incentives shape environmental outcomes.
            </p>
            <p>
              My current interests include circular economy, industrial ecology, industrial symbiosis, bio-conscious design, sustainability assessment, and climate-driven industrial transformation.
            </p>
            <p>
              I am particularly interested in moving between ideas and implementation: understanding a problem, examining the system that sustains it, developing a structured hypothesis, and exploring what an intervention could look like in practice.
            </p>
            <p>
              I am building toward a career at the intersection of sustainability research, industrial innovation, and systems design, with a particular interest in solutions that can support sustainable industrialization in Africa.
            </p>

            {/* CV Download / View Trigger */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenCV}
                className="px-6 py-3 text-xs font-semibold tracking-wide uppercase text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] transition-colors rounded-sm flex items-center gap-2 focus-visible:outline-none"
              >
                <FileDown className="w-4 h-4 text-[#C2D77A] dark:text-[#17211B]" aria-hidden="true" />
                <span>View Full Curriculum Vitae</span>
              </button>
              <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
                Includes verified educational records, credentials & methodologies
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Education */}
      <section className="space-y-6">
        <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-3 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-[#C77B5B]" aria-hidden="true" />
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
            Formal Education
          </h2>
        </div>

        <div className="space-y-4">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm space-y-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="font-serif font-bold text-lg text-[#263B30] dark:text-[#F5F3EA]">
                  {item.institution}
                </h3>
                <span className="font-mono text-xs text-[#C77B5B] font-semibold">{item.years}</span>
              </div>
              <div className="text-sm font-semibold text-[#252923] dark:text-[#F5F3EA]">
                {item.degree} — <span className="font-normal text-xs text-[#C77B5B]">{item.status}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed pt-1">
                {item.notes}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Professional Development */}
      <section className="space-y-6">
        <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-3 flex items-center gap-2">
          <Award className="w-4 h-4 text-[#C77B5B]" aria-hidden="true" />
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
            Professional Development & Specialized Training
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {professionalCourses.map((course, idx) => (
            <div
              key={idx}
              className="p-5 bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="text-xs text-[#C77B5B] font-medium">{course.provider}</div>
                <h3 className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA] leading-snug">
                  {course.course}
                </h3>
                <div className="text-[11px] font-mono text-[#252923]/60 dark:text-[#F5F3EA]/60">{course.period}</div>
              </div>
              <p className="text-xs text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed pt-2 border-t border-[#252923]/5 dark:border-[#F5F3EA]/10">
                {course.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Core Capabilities */}
      <section className="space-y-6">
        <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-3 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#C77B5B]" aria-hidden="true" />
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
            Core Capabilities & Tooling
          </h2>
        </div>

        <div className="p-6 bg-[#ECE9DD] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm text-[#252923] dark:text-[#F5F3EA]">
            {capabilities.map((cap, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="text-[#C2D77A] font-bold mt-0.5">▪</span>
                <span className="leading-snug">{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Languages */}
      <section className="space-y-6">
        <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-3 flex items-center gap-2">
          <Globe2 className="w-4 h-4 text-[#C77B5B]" aria-hidden="true" />
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
            Languages
          </h2>
        </div>

        <div className="p-6 bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm flex flex-col sm:flex-row sm:items-center gap-8 text-sm">
          <div>
            <div className="font-serif font-bold text-base text-[#263B30] dark:text-[#F5F3EA]">English</div>
            <div className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 mt-0.5">Fluent / Full Professional Working Proficiency</div>
          </div>
          <div className="h-6 w-px bg-[#252923]/15 dark:bg-[#F5F3EA]/15 hidden sm:block" />
          <div>
            <div className="font-serif font-bold text-base text-[#263B30] dark:text-[#F5F3EA]">Yoruba</div>
            <div className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 mt-0.5">Native / Mother Tongue Proficiency</div>
          </div>
        </div>
      </section>

      {/* 6. Grounding Note */}
      <div className="p-6 bg-[#ECE9DD] dark:bg-[#1E2B22]/70 border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 space-y-1.5">
        <div className="flex items-center gap-2 font-semibold text-[#263B30] dark:text-[#C2D77A]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C77B5B]" aria-hidden="true" />
          <span>Epistemic Rigor & Transparency</span>
        </div>
        <p>
          Ilori Toluwa does not claim institutional fellowships, corporate executive appointments, or validated industrial pilot results that have not taken place. All research is conducted with rigorous self-directed scholarship and transparent methodological boundaries.
        </p>
      </div>
    </div>
  );
};
