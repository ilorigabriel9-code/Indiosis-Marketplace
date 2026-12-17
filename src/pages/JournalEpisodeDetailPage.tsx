import React, { useState, useEffect } from 'react';
import { EpisodeItem, FilmSeriesItem } from '../types/journal';
import {
  getEpisodeBySlugs,
  getFilmSeriesBySlug,
  getPublishedEpisodes,
} from '../services/journalService';
import {
  ArrowLeft,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface JournalEpisodeDetailPageProps {
  seriesSlug: string;
  episodeSlug: string;
  onBackToSeries: () => void;
  onNavigateToEpisode: (seriesSlug: string, episodeSlug: string) => void;
}

export const JournalEpisodeDetailPage: React.FC<JournalEpisodeDetailPageProps> = ({
  seriesSlug,
  episodeSlug,
  onBackToSeries,
  onNavigateToEpisode,
}) => {
  const [episode, setEpisode] = useState<EpisodeItem | null>(null);
  const [series, setSeries] = useState<FilmSeriesItem | null>(null);
  const [allEpisodes, setAllEpisodes] = useState<EpisodeItem[]>([]);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadEpisode() {
      setLoading(true);
      try {
        const [ep, s] = await Promise.all([
          getEpisodeBySlugs(seriesSlug, episodeSlug),
          getFilmSeriesBySlug(seriesSlug),
        ]);
        if (s) {
          const eps = await getPublishedEpisodes(s.id);
          if (isMounted) setAllEpisodes(eps);
        }
        if (isMounted) {
          setEpisode(ep || null);
          setSeries(s || null);
        }
      } catch (err) {
        console.error('Error fetching episode:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadEpisode();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      isMounted = false;
    };
  }, [seriesSlug, episodeSlug]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Find previous and next episodes
  const currentIndex = allEpisodes.findIndex((e) => e.slug === episodeSlug);
  const prevEpisode = currentIndex > 0 ? allEpisodes[currentIndex - 1] : null;
  const nextEpisode =
    currentIndex >= 0 && currentIndex < allEpisodes.length - 1
      ? allEpisodes[currentIndex + 1]
      : null;

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center font-mono text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
        Loading film episode...
      </div>
    );
  }

  if (!episode || !series) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
          Episode Not Found
        </h2>
        <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70">
          The requested episode could not be loaded.
        </p>
        <button
          onClick={onBackToSeries}
          className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] rounded-sm"
        >
          Return to Series
        </button>
      </div>
    );
  }

  return (
    <article className="max-w-5xl mx-auto px-6 py-10 md:py-16 space-y-12">
      {/* Top Breadcrumbs */}
      <div className="flex items-center justify-between gap-4 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4">
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={onBackToSeries}
            className="font-medium text-[#263B30] dark:text-[#C2D77A] hover:underline flex items-center gap-1 focus-visible:outline-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{series.title}</span>
          </button>
          <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">/</span>
          <span className="font-mono text-[#252923]/60 dark:text-[#F5F3EA]/60">
            Episode {episode.episodeNumber}
          </span>
        </div>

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
              <span>Share Episode</span>
            </>
          )}
        </button>
      </div>

      {/* Episode Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono font-bold text-[#C77B5B]">
            Episode {episode.episodeNumber}
          </span>
          {episode.runtime && (
            <>
              <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
              <span className="flex items-center gap-1 text-[#252923]/60 dark:text-[#F5F3EA]/60 font-mono">
                <Clock className="w-3 h-3" />
                {episode.runtime}
              </span>
            </>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight leading-tight">
          {episode.title}
        </h1>
      </div>

      {/* Video Player */}
      <div className="space-y-3">
        <div className="relative aspect-video w-full rounded-sm overflow-hidden bg-black shadow-xl border border-[#252923]/20 dark:border-[#F5F3EA]/15">
          {episode.embedUrl ? (
            <iframe
              src={episode.embedUrl}
              title={episode.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#F5F3EA] space-y-4">
              <p className="text-sm max-w-md">
                Hosted playback stream is undergoing transcode processing.
              </p>
              {episode.externalUrl && (
                <a
                  href={episode.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 bg-[#C2D77A] text-[#17211B] font-semibold text-xs rounded-sm inline-flex items-center gap-2 hover:bg-[#d4e695]"
                >
                  <span>Watch on External Source</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Sequential Navigation Toolbar */}
        <div className="flex items-center justify-between gap-4 pt-2">
          {prevEpisode ? (
            <button
              onClick={() => onNavigateToEpisode(series.slug, prevEpisode.slug)}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#F5F3EA] bg-[#ECE9DD] dark:bg-[#1E2B22] hover:bg-[#E6E1D1] dark:hover:bg-[#263B30] rounded-sm flex items-center gap-1.5 transition-colors focus-visible:outline-none"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Ep {prevEpisode.episodeNumber}: {prevEpisode.title.slice(0, 24)}...</span>
            </button>
          ) : (
            <div />
          )}

          {nextEpisode ? (
            <button
              onClick={() => onNavigateToEpisode(series.slug, nextEpisode.slug)}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] rounded-sm flex items-center gap-1.5 transition-colors focus-visible:outline-none"
            >
              <span>Next: Ep {nextEpisode.episodeNumber}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onBackToSeries}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#C2D77A] border border-[#263B30]/20 dark:border-[#C2D77A]/20 rounded-sm hover:underline"
            >
              Series Complete · View All
            </button>
          )}
        </div>
      </div>

      {/* Episode Synopsis */}
      <section className="space-y-4 pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
          Episode Synopsis & Investigation
        </h2>
        <p className="text-base text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed font-sans">
          {episode.synopsis}
        </p>
      </section>

      {/* Transcript or Production Notes */}
      {episode.transcript && (
        <section className="space-y-4 p-6 sm:p-8 bg-[#FAF8F2] dark:bg-[#1E2B22] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C77B5B]" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
              Production Transcript & Notes
            </h2>
          </div>
          <div className="font-mono text-xs text-[#252923]/80 dark:text-[#F5F3EA]/80 whitespace-pre-wrap leading-relaxed">
            {episode.transcript}
          </div>
        </section>
      )}
    </article>
  );
};
