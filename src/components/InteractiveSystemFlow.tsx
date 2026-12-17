import React, { useState } from 'react';
import { Layers, Box, Factory, RefreshCw, Globe, ChevronRight } from 'lucide-react';

interface StageInfo {
  id: string;
  number: string;
  title: string;
  icon: React.ElementType;
  question: string;
  leveragePoint: string;
  africanContext: string;
  examples: string[];
}

const STAGES: StageInfo[] = [
  {
    id: 'materials',
    number: '01',
    title: 'Materials',
    icon: Layers,
    question: 'What foundational molecules and structural composites are we selecting?',
    leveragePoint: 'Eliminating toxic petrochemical binders and un-separable laminates at the atomic and cellular origin before manufacturing begins.',
    africanContext: 'Leveraging abundant agricultural residues (cassava starch, bagasse, oil palm fibers) to pioneer ambient, regional biopolymer synthesis.',
    examples: ['Bio-composites', 'Mono-material resins', 'Ambient synthesis', 'Non-toxic additives']
  },
  {
    id: 'products',
    number: '02',
    title: 'Products',
    icon: Box,
    question: 'How are components assembled, maintained, upgraded, and disassembled?',
    leveragePoint: 'Shifting from glued permanent enclosures to reversible mechanical fasteners and standardized modular sub-assemblies.',
    africanContext: 'Designing for reparability and local fabrication, supporting vibrant artisan maintenance ecosystems across West Africa.',
    examples: ['Design for De-manufacturing', 'Modular joinery', 'Component serialization', 'Standard interfaces']
  },
  {
    id: 'industries',
    number: '03',
    title: 'Industries',
    icon: Factory,
    question: 'Can manufacturing clusters function as interconnected metabolic ecologies?',
    leveragePoint: 'Structuring bilateral and multilateral resource exchanges so one factory’s waste heat or residue becomes another’s primary feed.',
    africanContext: 'Mapping co-located manufacturing corridors in industrial zones like Ikeja and Agbara to reduce expensive imported input reliance.',
    examples: ['By-product synergy', 'District heat recovery', 'Secondary feedstock depots', 'Shared wastewater recycling']
  },
  {
    id: 'resource-systems',
    number: '04',
    title: 'Resource Systems',
    icon: RefreshCw,
    question: 'How do reverse logistics, data protocols, and economic incentives coordinate flows?',
    leveragePoint: 'Establishing continuous digital material passports and transparent extended producer responsibility (EPR) mechanisms.',
    africanContext: 'Integrating decentralized informal waste reclaimers with formal secondary industrial compounders via low-friction digital tools.',
    examples: ['Digital material passports', 'Traceable EPR schemes', 'Reverse logistics', 'Sufficiency governance']
  },
  {
    id: 'planetary-outcomes',
    number: '05',
    title: 'Planetary Outcomes',
    icon: Globe,
    question: 'Does the aggregate industrial footprint regenerate rather than destabilize the biosphere?',
    leveragePoint: 'Applying the SEE Framework (Sufficiency, Effectiveness, Efficiency) to ensure absolute environmental boundaries are respected without rebound.',
    africanContext: 'Demonstrating that equitable industrialization and human prosperity in Africa can develop in mutual harmony with living ecosystems.',
    examples: ['Safe planetary boundaries', 'Restored soil & waterways', 'Zero toxic accumulation', 'Ecological resilience']
  }
];

export const InteractiveSystemFlow: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('materials');
  const activeStage = STAGES.find((s) => s.id === activeStageId) || STAGES[0];

  return (
    <div className="w-full bg-[#ECE9DD] dark:bg-[#1E2B22] rounded-sm p-6 md:p-8 border border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-8 transition-colors">
      {/* Visual Progression Strip */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#263B30] dark:text-[#C2D77A] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C2D77A]" aria-hidden="true" />
            <span>Systems Progression</span>
          </span>
          <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 hidden sm:inline">
            Select any stage to inspect systemic leverage points
          </span>
        </div>

        {/* Progression Nodes Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {STAGES.map((stage, idx) => {
            const isSelected = stage.id === activeStageId;
            const IconComponent = stage.icon;

            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`text-left p-3.5 rounded-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B30] dark:focus-visible:ring-[#C2D77A] flex flex-col justify-between min-h-[96px] ${
                  isSelected
                    ? 'bg-[#263B30] dark:bg-[#C2D77A] text-[#F5F3EA] dark:text-[#17211B] shadow-md ring-1 ring-[#C2D77A] dark:ring-[#F5F3EA]'
                    : 'bg-[#F5F3EA] dark:bg-[#161F19] text-[#252923] dark:text-[#F5F3EA] hover:bg-white dark:hover:bg-[#202C24] border border-[#252923]/10 dark:border-[#F5F3EA]/10'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isSelected ? 'text-[#C2D77A] dark:text-[#17211B]' : 'text-[#C77B5B]'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <IconComponent
                    className={`w-4 h-4 ${
                      isSelected ? 'text-[#C2D77A] dark:text-[#17211B]' : 'text-[#263B30] dark:text-[#C2D77A]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="pt-2">
                  <div className="text-xs font-semibold tracking-wide">
                    {stage.title}
                  </div>
                  <div
                    className={`text-[11px] truncate mt-0.5 ${
                      isSelected ? 'text-[#F5F3EA]/70 dark:text-[#17211B]/70' : 'text-[#252923]/60 dark:text-[#F5F3EA]/60'
                    }`}
                  >
                    {idx < STAGES.length - 1 ? 'Next →' : 'Planetary Target'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Detailed Breakdown Panel */}
      <div className="bg-[#F5F3EA] dark:bg-[#161F19] rounded-sm p-6 md:p-8 border border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-6 transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4">
          <div>
            <div className="text-xs font-mono text-[#C77B5B] uppercase tracking-wider font-semibold">
              Stage {activeStage.number} / 05 · Intervention Architecture
            </div>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
              {activeStage.title}
            </h3>
          </div>
          <div className="text-xs font-semibold text-[#252923] bg-[#C2D77A] px-3 py-1 rounded-sm self-start md:self-auto">
            Leverage Analysis
          </div>
        </div>

        {/* Guiding Question & Leverage Point */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-6 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C77B5B]">
              Core Interrogation
            </h4>
            <p className="text-sm md:text-base font-serif italic text-[#252923] dark:text-[#F5F3EA] leading-snug">
              “{activeStage.question}”
            </p>
            <div className="pt-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#C2D77A] mb-1">
                Systemic Leverage Point
              </h5>
              <p className="text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed">
                {activeStage.leveragePoint}
              </p>
            </div>
          </div>

          <div className="md:col-span-6 space-y-4 md:border-l md:border-[#252923]/10 dark:md:border-[#F5F3EA]/10 md:pl-6">
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#C2D77A] mb-1">
                African & Emerging Market Context
              </h5>
              <p className="text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed">
                {activeStage.africanContext}
              </p>
            </div>

            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#C77B5B] mb-2">
                Operational Elements
              </h5>
              <div className="flex flex-wrap gap-2 text-xs">
                {activeStage.examples.map((ex, i) => (
                  <span
                    key={i}
                    className="bg-[#ECE9DD] dark:bg-[#202C24] text-[#252923] dark:text-[#F5F3EA] px-2.5 py-1 rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progression Navigation Footer */}
        <div className="pt-2 flex items-center justify-between text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
          <span>
            Decisions at {activeStage.title} cascade across the entire industrial lifecycle.
          </span>
          {activeStageId !== 'planetary-outcomes' && (
            <button
              onClick={() => {
                const currentIndex = STAGES.findIndex((s) => s.id === activeStageId);
                if (currentIndex < STAGES.length - 1) {
                  setActiveStageId(STAGES[currentIndex + 1].id);
                }
              }}
              className="text-[#263B30] dark:text-[#C2D77A] font-semibold hover:text-[#C77B5B] transition-colors flex items-center gap-1 focus-visible:outline-none"
            >
              <span>Next: {STAGES[STAGES.findIndex((s) => s.id === activeStageId) + 1]?.title}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
