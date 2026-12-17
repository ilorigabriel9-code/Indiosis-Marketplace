import React from 'react';
import { X, Printer } from 'lucide-react';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#263B30]/85 backdrop-blur-sm p-4 sm:p-6 md:p-10 flex items-center justify-center animate-fadeIn"
    >
      <div className="bg-[#F5F3EA] dark:bg-[#1E2B22] text-[#252923] dark:text-[#F5F3EA] w-full max-w-4xl rounded-sm border border-[#252923]/20 dark:border-[#F5F3EA]/15 shadow-2xl overflow-hidden my-auto relative">
        {/* Modal Top Bar */}
        <div className="bg-[#ECE9DD] dark:bg-[#17211B] px-6 py-4 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-[#263B30] dark:text-[#C2D77A]">Curriculum Vitae</span>
            <span aria-hidden="true" className="text-[#C77B5B]">·</span>
            <span className="text-[#252923]/70 dark:text-[#F5F3EA]/70">Ilori Toluwa (Updated 2026)</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] rounded-sm transition-colors focus-visible:outline-none"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 text-[#C2D77A] dark:text-[#17211B]" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#252923]/60 dark:text-[#F5F3EA]/60 hover:text-[#252923] dark:hover:text-[#F5F3EA] rounded-sm transition-colors focus-visible:outline-none"
              aria-label="Close CV Modal"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable CV Content */}
        <div className="p-8 md:p-12 space-y-10 max-h-[80vh] overflow-y-auto font-sans">
          {/* Header */}
          <div className="border-b border-[#252923]/15 dark:border-[#F5F3EA]/15 pb-8">
            <h2 id="cv-modal-title" className="text-3xl md:text-4xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight">
              Ilori Toluwa
            </h2>
            <p className="text-base text-[#C77B5B] font-medium mt-1">
              Sustainability Researcher · Systems Thinker · Industrial Innovation Practitioner
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 mt-4">
              <span>Lagos, Nigeria</span>
              <span aria-hidden="true" className="text-[#C77B5B]">·</span>
              <a href="mailto:iloritolulope02@gmail.com" className="hover:underline text-[#263B30] dark:text-[#C2D77A] font-medium">
                iloritolulope02@gmail.com
              </a>
              <span aria-hidden="true" className="text-[#C77B5B]">·</span>
              <a
                href="https://www.instagram.com/ilori.is.nature/"
                target="_blank"
                rel="noreferrer"
                className="hover:underline text-[#263B30] dark:text-[#C2D77A] font-medium"
              >
                instagram.com/ilori.is.nature
              </a>
            </div>
          </div>

          {/* Research Focus & Biography Summary */}
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C77B5B] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-1">
              Executive Focus & Profile
            </h3>
            <p className="text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed">
              Emerging researcher with a background in biological systems and systems thinking, investigating how industrial production, material lifecycles, and economic incentives can be re-architected to function symbiotically with nature. Focused on circular economy, industrial symbiosis, sustainability assessment, and bio-conscious design frameworks suited to African industrial transformation.
            </p>
          </section>

          {/* Education */}
          <section className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C77B5B] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-1">
              Education
            </h3>
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                <span className="font-serif font-semibold text-base text-[#263B30] dark:text-[#F5F3EA]">
                  University of Lagos, Nigeria
                </span>
                <span className="text-xs font-mono text-[#C77B5B]">2020 – 2026</span>
              </div>
              <p className="text-sm text-[#252923] dark:text-[#F5F3EA] font-medium">
                Bachelor's Degree in Biology Education (Completed)
              </p>
              <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 leading-relaxed">
                Foundational studies in biological morphology, ecology, metabolic cycles, organismal physiology, and environmental systems pedagogy.
              </p>
            </div>
          </section>

          {/* Professional Development & Specialized Certifications */}
          <section className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C77B5B] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-1">
              Professional Development & Specialized Training
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-[#ECE9DD] dark:bg-[#17211B] rounded-sm space-y-1">
                <div className="font-semibold text-[#263B30] dark:text-[#C2D77A]">Smartan House — SmartanVarsity</div>
                <div className="text-[#252923]/80 dark:text-[#F5F3EA]/80">Industrial Proficiency Development Course</div>
                <div className="text-[#C77B5B] font-mono">July – October 2026</div>
              </div>

              <div className="p-3 bg-[#ECE9DD] dark:bg-[#17211B] rounded-sm space-y-1">
                <div className="font-semibold text-[#263B30] dark:text-[#C2D77A]">edX (Delft University of Technology)</div>
                <div className="text-[#252923]/80 dark:text-[#F5F3EA]/80">Circular Economy: An Introduction</div>
                <div className="text-[#252923]/60 dark:text-[#F5F3EA]/60">Closed-loop business models & value preservation</div>
              </div>

              <div className="p-3 bg-[#ECE9DD] dark:bg-[#17211B] rounded-sm space-y-1">
                <div className="font-semibold text-[#263B30] dark:text-[#C2D77A]">edX</div>
                <div className="text-[#252923]/80 dark:text-[#F5F3EA]/80">Sustainable Packaging in a Circular Economy</div>
                <div className="text-[#252923]/60 dark:text-[#F5F3EA]/60">Bio-plastics, mono-materials & de-packaging logistics</div>
              </div>

              <div className="p-3 bg-[#ECE9DD] dark:bg-[#17211B] rounded-sm space-y-1">
                <div className="font-semibold text-[#263B30] dark:text-[#C2D77A]">EKI Academy</div>
                <div className="text-[#252923]/80 dark:text-[#F5F3EA]/80">Climate Change Essentials for Corporates</div>
                <div className="text-[#252923]/60 dark:text-[#F5F3EA]/60">Corporate carbon accounting, GHG scopes & ESG alignment</div>
              </div>

              <div className="p-3 bg-[#ECE9DD] dark:bg-[#17211B] rounded-sm space-y-1">
                <div className="font-semibold text-[#263B30] dark:text-[#C2D77A]">UN Climate Change e-learning</div>
                <div className="text-[#252923]/80 dark:text-[#F5F3EA]/80">Mastering International Climate Negotiations</div>
                <div className="text-[#252923]/60 dark:text-[#F5F3EA]/60">UNFCCC architecture, COP diplomacy & multilateral treaties</div>
              </div>

              <div className="p-3 bg-[#ECE9DD] dark:bg-[#17211B] rounded-sm space-y-1">
                <div className="font-semibold text-[#263B30] dark:text-[#C2D77A]">UN Climate Change e-learning</div>
                <div className="text-[#252923]/80 dark:text-[#F5F3EA]/80">A Participant Guide of the UN Climate Change Process</div>
                <div className="text-[#252923]/60 dark:text-[#F5F3EA]/60">Nationally Determined Contributions (NDCs) & reporting rules</div>
              </div>
            </div>
          </section>

          {/* Core Capabilities & Methodologies */}
          <section className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C77B5B] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-1">
              Core Capabilities & Research Methodologies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-xs text-[#252923]/85 dark:text-[#F5F3EA]/85">
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>Independent research and literature synthesis</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>Problem framing and comparative analysis</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>Systems thinking and system-boundary exploration</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>Circular economy and resource-flow analysis</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>Industrial symbiosis and industrial ecology concepts</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>Sustainability assessment and resource-efficiency thinking</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>Product concept development and MVP scoping</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>User journeys, workflows, and digital platform conceptualization</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>AI-assisted research & product exploration</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#C2D77A] font-bold">▪</span>
                <span>Analytical tools: Notion, Zotero, spreadsheet modeling, Vensim, Stella</span>
              </div>
            </div>
          </section>

          {/* Languages */}
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C77B5B] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-1">
              Languages
            </h3>
            <div className="flex items-center gap-6 text-sm text-[#252923] dark:text-[#F5F3EA]">
              <div>
                <span className="font-semibold text-[#263B30] dark:text-[#C2D77A]">English</span>{' '}
                <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">(Fluent / Professional Proficiency)</span>
              </div>
              <div className="h-3 w-px bg-[#252923]/20 dark:bg-[#F5F3EA]/20" />
              <div>
                <span className="font-semibold text-[#263B30] dark:text-[#C2D77A]">Yoruba</span>{' '}
                <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">(Native Proficiency)</span>
              </div>
            </div>
          </section>

          {/* Verification & Digital Notice */}
          <div className="pt-6 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <span>Official digital curriculum vitae curated by Ilori Toluwa.</span>
            <span>Academic & professional records verified.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
