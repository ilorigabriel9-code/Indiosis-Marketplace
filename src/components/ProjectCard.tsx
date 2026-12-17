import React, { useState } from 'react';
import { Project } from '../types';
import { ArrowUpRight, Compass } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (projectId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      onClick={() => onSelect(project.id)}
      className="group cursor-pointer bg-[#F5F3EA] dark:bg-[#1E2B22] border border-[#252923]/12 dark:border-[#F5F3EA]/12 hover:border-[#263B30] dark:hover:border-[#C2D77A] transition-all duration-200 rounded-sm overflow-hidden flex flex-col justify-between"
    >
      <div>
        {/* Project Thumbnail Image with Zero-Broken-Image fallback */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE9DD] dark:bg-[#161F19] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10">
          {!imageError ? (
            <img
              src={project.image}
              alt={`${project.title} - ${project.category}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#ECE9DD] dark:bg-[#161F19] text-[#263B30] dark:text-[#C2D77A]">
              <Compass className="w-8 h-8 mb-2 opacity-60 text-[#C77B5B]" aria-hidden="true" />
              <span className="font-serif text-sm font-semibold text-[#252923] dark:text-[#F5F3EA]">{project.title}</span>
              <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 mt-1">{project.category}</span>
            </div>
          )}

          {/* Subtle overlay gradient on hover */}
          <div className="absolute inset-0 bg-[#263B30]/0 dark:bg-[#C2D77A]/0 group-hover:bg-[#263B30]/10 dark:group-hover:bg-[#C2D77A]/10 transition-colors pointer-events-none" />
        </div>

        {/* Card Content */}
        <div className="p-6 space-y-3">
          {/* Unboxed Metadata with Typographic Separator (Zero-Pill Rule) */}
          <div className="flex items-center gap-2 text-xs tracking-wide">
            <span className="font-medium text-[#C77B5B]">{project.category}</span>
            <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
            <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60">{project.status}</span>
          </div>

          {/* Project Title */}
          <h3 className="text-xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] group-hover:text-[#192720] dark:group-hover:text-[#C2D77A] transition-colors leading-tight">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-[#252923]/85 dark:text-[#F5F3EA]/80 leading-relaxed line-clamp-3">
            {project.oneLiner}
          </p>
        </div>
      </div>

      {/* Card Action Link */}
      <div className="px-6 pb-6 pt-3 border-t border-[#252923]/8 dark:border-[#F5F3EA]/8 flex items-center justify-between text-xs font-semibold text-[#263B30] dark:text-[#C2D77A]">
        <span className="group-hover:underline">Explore research & framework</span>
        <div className="w-6 h-6 rounded-full bg-[#ECE9DD] dark:bg-[#161F19] group-hover:bg-[#C2D77A] flex items-center justify-center transition-colors">
          <ArrowUpRight className="w-3.5 h-3.5 text-[#263B30] group-hover:text-[#17211B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </div>
      </div>
    </article>
  );
};
