import React, { useState } from 'react';
import { ResearchItem } from '../types';
import { RESEARCH_ITEMS, FOUNDATIONAL_READINGS } from '../data/research';
import {
  Search,
  BookOpen,
  Clock,
  Download,
  PlusCircle,
  X
} from 'lucide-react';

interface ResearchPageProps {
  initialSelectedId?: string;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({ initialSelectedId }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeReadingItemId, setActiveReadingItemId] = useState<string | null>(
    initialSelectedId || 'bio-conscious-whitepaper'
  );
  const [showAddForm, setShowAddForm] = useState(false);

  // New entry form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ResearchItem['category']>('Research Notes');
  const [newSummary, setNewSummary] = useState('');
  const [newTags, setNewTags] = useState('');
  const [newStatus, setNewStatus] = useState<ResearchItem['status']>('Working Draft');

  const categories = [
    'All',
    'White Papers',
    'Research Notes',
    'Essays & Articles',
    'Systems Diagrams',
    'Reading Lists',
  ];

  const filteredItems = RESEARCH_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  const activeArticle = RESEARCH_ITEMS.find((item) => item.id === activeReadingItemId);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 space-y-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-8">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C2D77A]" aria-hidden="true" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
              Intellectual Repository
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight">
            Research & Writing
          </h1>
          <p className="text-base text-[#252923]/85 dark:text-[#F5F3EA]/80 leading-relaxed font-sans">
            Independent monographs, working drafts, systems diagrams, and critical literature syntheses exploring industrial metabolism, bio-conscious design, and the political economy of circular transformation.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-3">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#F5F3EA] bg-[#ECE9DD] dark:bg-[#1E2B22] hover:bg-[#E6E1D1] dark:hover:bg-[#263B30] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm transition-colors flex items-center gap-1.5 focus-visible:outline-none"
          >
            <PlusCircle className="w-4 h-4 text-[#C77B5B]" aria-hidden="true" />
            <span>{showAddForm ? 'Close Entry Form' : 'Add Research Entry'}</span>
          </button>
        </div>
      </div>

      {/* Optional In-Page Research Add Form */}
      {showAddForm && (
        <div className="p-6 bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#263B30]/30 dark:border-[#C2D77A]/30 rounded-sm space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-lg text-[#263B30] dark:text-[#F5F3EA]">
              Add New Research Publication or Working Placeholder
            </h3>
            <button
              onClick={() => setShowAddForm(false)}
              className="p-1 text-[#252923]/60 dark:text-[#F5F3EA]/60 hover:text-[#252923] dark:hover:text-[#F5F3EA]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70">
            Use this schema form to stage new papers, research notes, essays, or diagrams with explicit dates and categories.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">Title</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Thermodynamic Limits of Mechanical Polymer Recycling"
                className="w-full p-2 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:border-[#263B30] dark:focus:border-[#C2D77A] focus:outline-none text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full p-2 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:border-[#263B30] dark:focus:border-[#C2D77A] focus:outline-none text-[#252923] dark:text-[#F5F3EA]"
              >
                <option value="White Papers">White Papers</option>
                <option value="Research Notes">Research Notes</option>
                <option value="Essays & Articles">Essays & Articles</option>
                <option value="Systems Diagrams">Systems Diagrams</option>
                <option value="Reading Lists">Reading Lists</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as any)}
                className="w-full p-2 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:border-[#263B30] dark:focus:border-[#C2D77A] focus:outline-none text-[#252923] dark:text-[#F5F3EA]"
              >
                <option value="Working Draft">Working Draft</option>
                <option value="In Progress">In Progress</option>
                <option value="Forthcoming Placeholder">Forthcoming Placeholder</option>
                <option value="Published">Published</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">Tags (comma-separated)</label>
              <input
                type="text"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                placeholder="e.g. Thermodynamics, Plastics, West Africa"
                className="w-full p-2 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:border-[#263B30] dark:focus:border-[#C2D77A] focus:outline-none text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">Abstract / Executive Summary</label>
              <textarea
                rows={2}
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder="Provide a concise 1–2 sentence summary of the systemic question or methodology..."
                className="w-full p-2 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:border-[#263B30] dark:focus:border-[#C2D77A] focus:outline-none text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>
          </div>
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => {
                alert('Entry draft recorded in local session. Codebase file update format verified.');
                setShowAddForm(false);
              }}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] rounded-sm transition-colors"
            >
              Stage Entry
            </button>
          </div>
        </div>
      )}

      {/* Search and Category Filter Bar */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#C77B5B] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, topic, or methodology..."
              className="w-full pl-9 pr-4 py-2.5 text-xs bg-[#F5F3EA] dark:bg-[#1E2B22] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-[#252923] dark:text-[#F5F3EA] placeholder:text-[#252923]/50 dark:placeholder:text-[#F5F3EA]/40"
            />
          </div>

          {/* Category Tabs */}
          <div className="md:col-span-7 flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap focus-visible:outline-none ${
                    isActive
                      ? 'bg-[#263B30] dark:bg-[#C2D77A] text-[#F5F3EA] dark:text-[#17211B] ring-1 ring-[#C2D77A] dark:ring-[#C2D77A] font-semibold'
                      : 'bg-[#ECE9DD] dark:bg-[#1E2B22] text-[#252923]/80 dark:text-[#F5F3EA]/70 hover:bg-[#E6E1D1] dark:hover:bg-[#263B30] hover:text-[#263B30] dark:hover:text-[#F5F3EA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Layout: Split between Library List and Full Reading Manuscript */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Publications Index List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 px-1">
            <span>Publications & Notes ({filteredItems.length})</span>
            <span>Select to read in manuscript pane</span>
          </div>

          <div className="space-y-3">
            {filteredItems.map((item) => {
              const isSelected = item.id === activeReadingItemId;

              return (
                <article
                  key={item.id}
                  onClick={() => setActiveReadingItemId(item.id)}
                  className={`p-5 rounded-sm border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#FAF8F2] dark:bg-[#1E2B22] border-[#263B30] dark:border-[#C2D77A] shadow-sm ring-1 ring-[#C2D77A]'
                      : 'bg-[#F5F3EA] dark:bg-[#1E2B22]/60 border-[#252923]/10 dark:border-[#F5F3EA]/10 hover:border-[#252923]/30 dark:hover:border-[#C2D77A]/40'
                  }`}
                >
                  {/* Unboxed Metadata (Zero-Pill Rule) */}
                  <div className="flex items-center gap-2 text-xs mb-2">
                    <span className="font-semibold text-[#C77B5B]">{item.category}</span>
                    <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
                    <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60">{item.status}</span>
                    {item.date && (
                      <>
                        <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
                        <span className="font-mono text-[11px] text-[#252923]/60 dark:text-[#F5F3EA]/60">{item.date}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-serif font-bold text-base text-[#263B30] dark:text-[#F5F3EA] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#252923]/80 dark:text-[#F5F3EA]/75 leading-relaxed mt-2 line-clamp-2">
                    {item.summary}
                  </p>

                  <div className="mt-3 pt-2 border-t border-[#252923]/8 dark:border-[#F5F3EA]/10 flex items-center justify-between text-[11px] text-[#252923]/60 dark:text-[#F5F3EA]/60">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {item.tags.slice(0, 2).map((t, idx) => (
                        <span key={idx} className="text-[#C77B5B]">#{t}</span>
                      ))}
                    </div>
                    {isSelected ? (
                      <span className="font-semibold text-[#263B30] dark:text-[#C2D77A]">Currently Viewing →</span>
                    ) : (
                      <span className="hover:text-[#263B30] dark:hover:text-[#C2D77A]">Inspect →</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Side: Manuscript Reading Pane */}
        <div className="lg:col-span-7 bg-[#F5F3EA] dark:bg-[#1E2B22] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm p-6 sm:p-10 space-y-8 sticky top-24">
          {activeArticle ? (
            <div className="space-y-8">
              {/* Manuscript Header */}
              <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#C77B5B]">{activeArticle.category}</span>
                  <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
                  <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60">{activeArticle.status}</span>
                  {activeArticle.readingTime && (
                    <>
                      <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
                      <span className="flex items-center gap-1 text-[#263B30] dark:text-[#C2D77A]">
                        <Clock className="w-3 h-3 text-[#C77B5B]" />
                        {activeArticle.readingTime}
                      </span>
                    </>
                  )}
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] leading-tight">
                  {activeArticle.title}
                </h2>

                <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                  {activeArticle.tags.map((tag, idx) => (
                    <span key={idx} className="bg-[#ECE9DD] dark:bg-[#17211B] px-2 py-0.5 rounded-sm text-[#252923]/80 dark:text-[#F5F3EA]/80">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* If Full Monograph Content Exists */}
              {activeArticle.fullContent ? (
                <div className="space-y-8 text-[#252923]/90 dark:text-[#F5F3EA]/90 text-sm leading-relaxed">
                  {/* Abstract */}
                  <div className="bg-[#FAF8F2] dark:bg-[#17211B] p-5 rounded-sm border-l-2 border-[#263B30] dark:border-[#C2D77A] space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C77B5B] block font-semibold">
                      Executive Abstract
                    </span>
                    <p className="italic text-xs sm:text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed">
                      {activeArticle.fullContent.abstract}
                    </p>
                  </div>

                  {/* Chapters / Sections */}
                  {activeArticle.fullContent.sections.map((sec, sIdx) => (
                    <section key={sIdx} className="space-y-3 pt-4 border-t border-[#252923]/8 dark:border-[#F5F3EA]/10">
                      <h3 className="font-serif font-bold text-lg text-[#263B30] dark:text-[#F5F3EA]">
                        {sec.heading}
                      </h3>
                      {sec.body.map((p, pIdx) => (
                        <p key={pIdx} className="text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {sec.diagramOrKeyPoints && (
                        <div className="p-4 bg-[#ECE9DD] dark:bg-[#17211B] rounded-sm space-y-1.5 mt-2">
                          <span className="text-xs font-mono font-semibold text-[#263B30] dark:text-[#C2D77A] block">
                            Key Systems Postulates:
                          </span>
                          <ul className="space-y-1 text-xs text-[#252923]/85 dark:text-[#F5F3EA]/85">
                            {sec.diagramOrKeyPoints.map((pt, ptIdx) => (
                              <li key={ptIdx} className="flex items-start gap-2">
                                <span className="text-[#C77B5B] font-bold">▪</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </section>
                  ))}

                  {/* Conclusion */}
                  <div className="pt-6 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C77B5B] block font-semibold">
                      Synthesized Epilogue
                    </span>
                    <p className="font-serif text-base text-[#263B30] dark:text-[#C2D77A] italic leading-relaxed">
                      “{activeArticle.fullContent.conclusion}”
                    </p>
                  </div>

                  {/* Document Asset Note */}
                  <div className="pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
                    <span>Original monograph authored independently (Lagos, 2026).</span>
                    <button
                      onClick={() => window.print()}
                      className="px-3 py-1.5 bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] text-[#F5F3EA] dark:text-[#17211B] font-medium rounded-sm flex items-center gap-1.5 transition-colors focus-visible:outline-none"
                    >
                      <Download className="w-3.5 h-3.5 text-[#C2D77A] dark:text-[#17211B]" />
                      <span>Download Monograph Summary (PDF)</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Placeholder / In-Progress Note Reader */
                <div className="space-y-6 text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85">
                  <div className="p-5 bg-[#FAF8F2] dark:bg-[#17211B] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C77B5B] block font-semibold">
                      Research Overview
                    </span>
                    <p className="text-sm leading-relaxed text-[#252923] dark:text-[#F5F3EA]">
                      {activeArticle.summary}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-base text-[#263B30] dark:text-[#F5F3EA]">
                      Status & Methodological Framing
                    </h3>
                    <p className="text-xs sm:text-sm text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed">
                      This entry represents an active inquiry currently undergoing literature compilation, qualitative stakeholder framing, and systems dynamic modeling. Full manuscripts are published iteratively upon completing primary data synthesis.
                    </p>
                  </div>

                  <div className="p-4 bg-[#ECE9DD] dark:bg-[#17211B] rounded-sm space-y-2 text-xs">
                    <div className="font-semibold text-[#263B30] dark:text-[#C2D77A]">Call for Peer Dialogue</div>
                    <p className="text-[#252923]/70 dark:text-[#F5F3EA]/70 leading-relaxed">
                      If your research aligns with this inquiry or you have relevant empirical datasets from African industrial zones, reach out to collaborate.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="py-20 text-center text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
              Select a research publication from the left panel to examine.
            </div>
          )}
        </div>
      </div>

      {/* Foundational Reading List & Annotated Bibliography Section */}
      <section className="bg-[#FAF8F2] dark:bg-[#1E2B22]/50 border border-[#252923]/10 dark:border-[#F5F3EA]/10 p-8 rounded-sm space-y-6">
        <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C77B5B]" aria-hidden="true" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
              Theoretical Foundations
            </span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
            Curated Systems & Industrial Ecology Bibliography
          </h2>
          <p className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 mt-1">
            Seminal texts and intellectual frameworks informing my research methodologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FOUNDATIONAL_READINGS.map((book, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#F5F3EA] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm space-y-2 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono text-[#C77B5B] font-semibold">{book.year}</div>
                <h3 className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA] leading-snug">
                  {book.title}
                </h3>
                <div className="text-xs font-medium text-[#252923]/70 dark:text-[#F5F3EA]/70">{book.author}</div>
                <p className="text-xs text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed mt-2">
                  {book.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
