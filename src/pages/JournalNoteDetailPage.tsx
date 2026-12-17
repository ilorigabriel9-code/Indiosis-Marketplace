import React, { useState, useEffect } from 'react';
import { FieldNoteItem } from '../types/journal';
import { getFieldNoteBySlug, getPublishedFieldNotes } from '../services/journalService';
import DOMPurify from 'dompurify';
import {
  ArrowLeft,
  Share2,
  Check,
  Clock,
  BookOpen,
  Calendar,
  User,
} from 'lucide-react';

interface JournalNoteDetailPageProps {
  slug: string;
  onBack: () => void;
  onSelectNote: (slug: string) => void;
}

export const JournalNoteDetailPage: React.FC<JournalNoteDetailPageProps> = ({
  slug,
  onBack,
  onSelectNote,
}) => {
  const [note, setNote] = useState<FieldNoteItem | null>(null);
  const [otherNotes, setOtherNotes] = useState<FieldNoteItem[]>([]);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadNote() {
      setLoading(true);
      try {
        const found = await getFieldNoteBySlug(slug);
        const all = await getPublishedFieldNotes();
        if (isMounted) {
          setNote(found || null);
          setOtherNotes(all.filter((n) => n.slug !== slug).slice(0, 3));
        }
      } catch (err) {
        console.error('Failed to load note:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadNote();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Convert simple markdown headings, lists, bold to HTML and sanitize safely
  const formatBody = (content: string) => {
    if (!content) return '';

    // If content is already HTML or markdown
    let formatted = content
      // Headings
      .replace(/^### (.*$)/gim, '<h3 class="font-serif text-xl font-bold text-[#263B30] dark:text-[#F5F3EA] mt-8 mb-3">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="font-serif text-2xl font-bold text-[#263B30] dark:text-[#F5F3EA] mt-10 mb-4 pb-2 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10">$1</h2>')
      // Bold & Italic
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Blockquotes
      .replace(/^\> (.*$)/gim, '<blockquote class="border-l-2 border-[#C2D77A] pl-4 italic my-4 text-[#252923]/90 dark:text-[#F5F3EA]/90">$1</blockquote>')
      // Unordered lists
      .replace(/^- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      // Paragraphs
      .replace(/\n\n+/g, '</p><p class="my-4 leading-relaxed">');

    formatted = `<p class="my-4 leading-relaxed">${formatted}</p>`;
    return DOMPurify.sanitize(formatted);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center font-mono text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
        Loading field note...
      </div>
    );
  }

  if (!note) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
          Field Note Not Found
        </h2>
        <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70">
          The requested essay could not be located.
        </p>
        <button
          onClick={onBack}
          className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] rounded-sm"
        >
          Return to Journal
        </button>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-6 py-10 md:py-16 space-y-12">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4">
        <button
          onClick={onBack}
          className="text-xs font-medium text-[#263B30] dark:text-[#C2D77A] hover:underline flex items-center gap-1.5 focus-visible:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </button>

        <button
          onClick={handleShare}
          className="px-3 py-1.5 text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 hover:text-[#263B30] dark:hover:text-[#F5F3EA] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm flex items-center gap-1.5 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-[#C77B5B]" />
              <span>Share Note</span>
            </>
          )}
        </button>
      </div>

      {/* Note Editorial Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono uppercase font-bold text-[#C77B5B] flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" /> Field Note
          </span>
          {note.readingTime && (
            <>
              <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
              <span className="flex items-center gap-1 text-[#252923]/60 dark:text-[#F5F3EA]/60 font-mono">
                <Clock className="w-3 h-3 text-[#C77B5B]" />
                {note.readingTime}
              </span>
            </>
          )}
          {note.publicationDate && (
            <>
              <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
              <span className="flex items-center gap-1 text-[#252923]/60 dark:text-[#F5F3EA]/60 font-mono">
                <Calendar className="w-3 h-3" />
                {note.publicationDate}
              </span>
            </>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight leading-tight">
          {note.title}
        </h1>

        <div className="p-4 bg-[#FAF8F2] dark:bg-[#1E2B22] border-l-2 border-[#263B30] dark:border-[#C2D77A] rounded-sm text-sm italic text-[#252923]/85 dark:text-[#F5F3EA]/85">
          {note.excerpt}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4">
          <span className="flex items-center gap-1 font-medium text-[#263B30] dark:text-[#C2D77A]">
            <User className="w-3.5 h-3.5" />
            <span>Author: Ilori Toluwa</span>
          </span>
          <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
          <span>Lagos, Nigeria</span>
        </div>
      </header>

      {/* Optional Cover Image */}
      {note.coverImage && (
        <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#252923]/15 dark:border-[#F5F3EA]/15 bg-[#ECE9DD] dark:bg-[#17211B]">
          <img
            src={note.coverImage}
            alt={note.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Main Body */}
      <section
        className="text-base sm:text-lg text-[#252923]/90 dark:text-[#F5F3EA]/90 leading-relaxed font-sans"
        dangerouslySetInnerHTML={{ __html: formatBody(note.body) }}
      />

      {/* Tags and Citations Footer */}
      <footer className="pt-8 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60 font-mono">Topic indexing:</span>
          {(note.tags || []).map((t, idx) => (
            <span
              key={idx}
              className="bg-[#ECE9DD] dark:bg-[#1E2B22] px-2.5 py-1 rounded-sm text-[#252923]/80 dark:text-[#F5F3EA]/80 font-mono text-xs"
            >
              #{t}
            </span>
          ))}
        </div>

        <div className="p-4 bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70">
          Independent monograph published in the Ilori Toluwa Research & Systems Innovation repository.
        </div>
      </footer>

      {/* Recommended Reading */}
      {otherNotes.length > 0 && (
        <section className="pt-10 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-4">
          <h3 className="font-serif font-bold text-lg text-[#263B30] dark:text-[#F5F3EA]">
            Further Field Notes & Investigations
          </h3>
          <div className="space-y-3">
            {otherNotes.map((o) => (
              <div
                key={o.id}
                onClick={() => onSelectNote(o.slug)}
                className="group cursor-pointer p-4 rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 bg-[#FAF8F2] dark:bg-[#1E2B22] hover:border-[#263B30] dark:hover:border-[#C2D77A] transition-all flex items-baseline justify-between gap-4"
              >
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA] group-hover:text-[#263B30] dark:group-hover:text-[#C2D77A] transition-colors">
                    {o.title}
                  </h4>
                  <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 line-clamp-1 mt-1">
                    {o.excerpt}
                  </p>
                </div>
                <span className="text-xs text-[#C77B5B] shrink-0 font-medium group-hover:translate-x-1 transition-transform">
                  Read →
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
