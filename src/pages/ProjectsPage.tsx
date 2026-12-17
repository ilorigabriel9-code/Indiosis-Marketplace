import React, { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';
import { Filter } from 'lucide-react';

interface ProjectsPageProps {
  onSelectProject: (projectId: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Industrial Symbiosis Infrastructure',
    'Sustainability Assessment',
    'Circular Resource Systems',
    'Environmental Action & Civic Innovation',
    'Bio-conscious Design & Material Innovation'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C2D77A]" aria-hidden="true" />
          <span className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
            Portfolio of Work
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight">
          Projects & Concept Models
        </h1>
        <p className="text-base sm:text-lg text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed font-sans">
          Independent research directions, systems frameworks, and product concepts exploring how industrial activity can be structurally realigned with biological systems.
        </p>
      </div>

      {/* Filter Tabs (Interactive Segmented Filter Bar) */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#252923]/70 dark:text-[#F5F3EA]/70">
          <Filter className="w-3.5 h-3.5 text-[#C77B5B]" aria-hidden="true" />
          <span>Filter by investigation area:</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B30] dark:focus-visible:ring-[#C2D77A] ${
                  isActive
                    ? 'bg-[#263B30] dark:bg-[#C2D77A] text-[#F5F3EA] dark:text-[#17211B] ring-1 ring-[#C2D77A] dark:ring-[#F5F3EA]'
                    : 'bg-[#ECE9DD] dark:bg-[#1E2B22] text-[#252923]/80 dark:text-[#F5F3EA]/80 hover:bg-[#E6E1D1] dark:hover:bg-[#28382C] hover:text-[#263B30] dark:hover:text-[#F5F3EA]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>

      {/* Epistemic note */}
      <div className="mt-12 p-6 bg-[#ECE9DD] dark:bg-[#1E2B22] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 text-xs text-[#252923]/75 dark:text-[#F5F3EA]/75 space-y-1.5 transition-colors">
        <div className="flex items-center gap-2 font-semibold text-[#263B30] dark:text-[#C2D77A]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C77B5B]" aria-hidden="true" />
          <span>Epistemic Transparency Note</span>
        </div>
        <p>
          All projects listed above represent independent research inquiries, conceptual frameworks, or early-stage product definitions formulated by Ilori Toluwa. None are presented as commercially deployed corporate products or institutional standards.
        </p>
      </div>
    </div>
  );
};
