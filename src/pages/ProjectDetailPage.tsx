import React, { useState } from 'react';
import { Project, Page } from '../types';
import { PROJECTS } from '../data/projects';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  CheckCircle2,
  HelpCircle,
  Activity,
  Layers,
  Clock
} from 'lucide-react';

interface ProjectDetailPageProps {
  projectId: string;
  onBack: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectResearch: (researchId: string) => void;
  onNavigate: (page: Page) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  projectId,
  onBack,
  onSelectProject,
  onSelectResearch,
  onNavigate,
}) => {
  const project = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];
  const [imageError, setImageError] = useState(false);

  // Determine prev and next project
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 md:py-16 space-y-16">
      {/* Top Breadcrumb & Back Action */}
      <div className="flex items-center justify-between border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4">
        <button
          onClick={onBack}
          className="text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#C2D77A] hover:text-[#C77B5B] flex items-center gap-1.5 focus-visible:outline-none transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to all projects</span>
        </button>

        <div className="text-xs font-mono text-[#C77B5B]">
          Project 0{currentIndex + 1} of 0{PROJECTS.length}
        </div>
      </div>

      {/* Project Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-[#C77B5B]">{project.category}</span>
          <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
          <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60">{project.status}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight">
          {project.title}
        </h1>

        <p className="text-lg sm:text-xl text-[#252923]/90 dark:text-[#F5F3EA]/90 font-serif leading-relaxed italic">
          “{project.oneLiner}”
        </p>
      </div>

      {/* Featured Visual */}
      <div className="rounded-sm overflow-hidden border border-[#252923]/15 dark:border-[#F5F3EA]/15 bg-[#ECE9DD] dark:bg-[#1E2B22] aspect-[16/9] shadow-sm">
        {!imageError ? (
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#ECE9DD] dark:bg-[#1E2B22] text-[#263B30] dark:text-[#C2D77A]">
            <Compass className="w-10 h-10 mb-2 opacity-50 text-[#C77B5B]" />
            <span className="font-serif text-base">{project.title}</span>
          </div>
        )}
      </div>

      {/* Special Deep-Dive for SEE Framework if active */}
      {project.id === 'see-framework' && (
        <section className="bg-[#FAF8F2] dark:bg-[#1E2B22] p-6 md:p-8 rounded-sm border border-[#252923]/15 dark:border-[#F5F3EA]/15 space-y-6 transition-colors">
          <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C77B5B] block font-semibold">
              Triadic Evaluation Architecture
            </span>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] mt-1">
              The Three Core SEE Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-[#F5F3EA] dark:bg-[#161F19] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-2">
              <div className="text-xs font-mono font-bold text-[#263B30] dark:text-[#C2D77A] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C2D77A]" aria-hidden="true" />
                <span>01 / SUFFICIENCY</span>
              </div>
              <h3 className="font-serif font-bold text-base text-[#252923] dark:text-[#F5F3EA]">When is enough enough?</h3>
              <p className="text-xs text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed">
                Interrogates whether the underlying consumption or resource use level is appropriate. Establishes absolute ecological ceilings and questions whether production should occur at all or be replaced by sharing, reuse, and demand reduction.
              </p>
            </div>

            <div className="p-4 bg-[#F5F3EA] dark:bg-[#161F19] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-2">
              <div className="text-xs font-mono font-bold text-[#263B30] dark:text-[#C2D77A] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C77B5B]" aria-hidden="true" />
                <span>02 / EFFECTIVENESS</span>
              </div>
              <h3 className="font-serif font-bold text-base text-[#252923] dark:text-[#F5F3EA]">Does it achieve the outcome?</h3>
              <p className="text-xs text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed">
                Examines whether the intervention genuinely achieves its intended systemic planetary outcome without triggering burden-shifting across life-cycle phases, geographies, or environmental domains (e.g. trading carbon for water scarcity).
              </p>
            </div>

            <div className="p-4 bg-[#F5F3EA] dark:bg-[#161F19] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-2">
              <div className="text-xs font-mono font-bold text-[#263B30] dark:text-[#C2D77A] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#263B30] dark:bg-[#F5F3EA]" aria-hidden="true" />
                <span>03 / EFFICIENCY</span>
              </div>
              <h3 className="font-serif font-bold text-base text-[#252923] dark:text-[#F5F3EA]">How well are inputs used?</h3>
              <p className="text-xs text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed">
                Measures input-output optimization: thermodynamic conversion, material yields, exergy efficiency, and energy ratios. Operates strictly within the boundary conditions set by Sufficiency and Effectiveness.
              </p>
            </div>
          </div>
          <p className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 italic">
            Note: Presented as an independent framework under active theoretical development, not an officially ratified international standard.
          </p>
        </section>
      )}

      {/* Problem & Question Being Investigated */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-2 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#C77B5B]" aria-hidden="true" />
          <span>The Problem & Core Question Investigated</span>
        </h2>
        <p className="text-base text-[#252923]/90 dark:text-[#F5F3EA]/85 leading-relaxed font-sans">
          {project.problem}
        </p>
      </section>

      {/* Core Hypothesis */}
      <section className="space-y-4 bg-[#ECE9DD] dark:bg-[#1E2B22] p-6 rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 transition-colors">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] flex items-center gap-2 font-semibold">
          <Activity className="w-4 h-4 text-[#C2D77A]" aria-hidden="true" />
          <span>Guiding Hypothesis</span>
        </h2>
        <p className="text-base font-serif font-medium text-[#252923] dark:text-[#F5F3EA] leading-relaxed">
          {project.coreHypothesis}
        </p>
      </section>

      {/* Proposed Approach */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-2 flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#263B30] dark:text-[#C2D77A]" aria-hidden="true" />
          <span>Proposed Research & Architectural Approach</span>
        </h2>
        <div className="space-y-3">
          {project.approach.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-[#FAF8F2] dark:bg-[#1E2B22] rounded-sm border border-[#252923]/8 dark:border-[#F5F3EA]/8">
              <span className="font-mono text-xs font-bold text-[#C77B5B] mt-0.5">
                0{idx + 1}.
              </span>
              <p className="text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Relevant Systems, Stakeholders & Material Flows */}
      <section className="space-y-4">
        <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C77B5B] block font-semibold">
            Systemic Topology
          </span>
          <h2 className="text-xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] mt-1">
            {project.systemsAndStakeholders.title}
          </h2>
          <p className="text-sm text-[#252923]/60 dark:text-[#F5F3EA]/60 mt-1">
            {project.systemsAndStakeholders.description}
          </p>
        </div>

        <div className="bg-[#F5F3EA] dark:bg-[#161F19] p-5 rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-3 font-mono text-xs transition-colors">
          {project.systemsAndStakeholders.flows.map((flow, idx) => (
            <div key={idx} className="flex items-start gap-2 text-[#252923] dark:text-[#F5F3EA] p-2 bg-[#ECE9DD]/80 dark:bg-[#202C24] rounded-sm">
              <span className="text-[#263B30] dark:text-[#C2D77A] font-bold">→</span>
              <span className="leading-relaxed">{flow}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Three-Tier Epistemic Scope (Established vs Current vs Future) */}
      <section className="space-y-4">
        <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-2">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C77B5B] block font-semibold">
            Epistemic Distinction
          </span>
          <h2 className="text-xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] mt-1">
            Project Maturity & Scope Bounds
          </h2>
          <p className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
            Explicit differentiation between established literature, current investigations, and future aspirations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-[#ECE9DD] dark:bg-[#1E2B22] rounded-sm space-y-2 border border-[#252923]/10 dark:border-[#F5F3EA]/10">
            <div className="flex items-center gap-1.5 font-semibold text-[#263B30] dark:text-[#C2D77A]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C2D77A]" />
              <span>Established Work</span>
            </div>
            <p className="text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed">
              {project.scopeNote.established}
            </p>
          </div>

          <div className="p-4 bg-[#ECE9DD] dark:bg-[#1E2B22] rounded-sm space-y-2 border border-[#252923]/10 dark:border-[#F5F3EA]/10">
            <div className="flex items-center gap-1.5 font-semibold text-[#263B30] dark:text-[#C2D77A]">
              <Clock className="w-3.5 h-3.5 text-[#C77B5B]" />
              <span>Current Research</span>
            </div>
            <p className="text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed">
              {project.scopeNote.currentResearch}
            </p>
          </div>

          <div className="p-4 bg-[#ECE9DD] dark:bg-[#1E2B22] rounded-sm space-y-2 border border-[#252923]/10 dark:border-[#F5F3EA]/10">
            <div className="flex items-center gap-1.5 font-semibold text-[#263B30] dark:text-[#C2D77A]">
              <Compass className="w-3.5 h-3.5 text-[#263B30] dark:text-[#C2D77A]" />
              <span>Future Ambition</span>
            </div>
            <p className="text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed">
              {project.scopeNote.futureAmbition}
            </p>
          </div>
        </div>
      </section>

      {/* Next Research Questions */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-2">
          Immediate Research Questions
        </h2>
        <ul className="space-y-2.5">
          {project.nextQuestions.map((q, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85">
              <span className="font-mono text-xs font-semibold text-[#C77B5B] mt-0.5">?</span>
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Related Writing & External Links */}
      <section className="space-y-4 pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A]">
          Documentation & References
        </h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => onNavigate('research')}
            className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] bg-[#263B30] hover:bg-[#192720] dark:bg-[#C2D77A] dark:text-[#17211B] dark:hover:bg-[#d0e38b] transition-colors rounded-sm flex items-center gap-2 focus-visible:outline-none"
          >
            <BookOpen className="w-4 h-4 text-[#C2D77A] dark:text-[#17211B]" />
            <span>Consult related writing in Research Library</span>
          </button>

          {project.externalLinks?.map((link, idx) => (
            <div
              key={idx}
              className="px-4 py-2.5 text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 bg-[#ECE9DD] dark:bg-[#1E2B22] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 flex items-center gap-2"
            >
              <span className="font-medium text-[#252923] dark:text-[#F5F3EA]">{link.label}</span>
              <span aria-hidden="true" className="text-[#C77B5B]">·</span>
              <span className="italic">{link.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Prev / Next Project Navigation Bar */}
      <div className="pt-10 border-t border-[#252923]/15 dark:border-[#F5F3EA]/15 flex items-center justify-between gap-4">
        {prevProject ? (
          <button
            onClick={() => {
              onSelectProject(prevProject.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-left group focus-visible:outline-none"
          >
            <div className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 text-[#C77B5B]" />
              <span>Previous project</span>
            </div>
            <div className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA] group-hover:text-[#C77B5B]">
              {prevProject.title}
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextProject ? (
          <button
            onClick={() => {
              onSelectProject(nextProject.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-right group focus-visible:outline-none"
          >
            <div className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 flex items-center justify-end gap-1">
              <span>Next project</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#C77B5B]" />
            </div>
            <div className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA] group-hover:text-[#C77B5B]">
              {nextProject.title}
            </div>
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};
