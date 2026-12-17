import React, { useState, useEffect } from 'react';
import { FilmSeriesItem, EpisodeItem } from '../types/journal';
import {
  getFilmSeriesBySlug,
  getPublishedEpisodes,
} from '../services/journalService';
import {
  ArrowLeft,
  Share2,
  Check,
  Play,
  Film,
  Clock,
  Sparkles,
} from 'lucide-react';

interface JournalSeriesDetailPageProps {
  seriesSlug: string;
  onBack: () => void;
  onSelectEpisode: (seriesSlug: string, episodeSlug: string) => void;
}

export const JournalSeriesDetailPage: React.FC<JournalSeriesDetailPageProps> = ({
  seriesSlug,
  onBack,
  onSelectEpisode,
}) => {
  const [series, setSeries] = useState<FilmSeriesItem | null>(null);
  const [episodes, setEpisodes] = useState<EpisodeItem[]>([]);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadSeries() {
      setLoading(true);
      try {
        const found = await getFilmSeriesBySlug(seriesSlug);
        if (found) {
          const eps = await getPublishedEpisodes(found.id);
          if (isMounted) {
            setSeries(found);
            setEpisodes(eps);
          }
        }
      } catch (err) {
        console.error('Failed to load series:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadSeries();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      isMounted = false;
    };
  }, [seriesSlug]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center font-mono text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
        Loading documentary series...
      </div>
    );
  }

  if (!series) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
          Series Not Found
        </h2>
        <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70">
          The requested film series could not be located.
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
    <article className="max-w-5xl mx-auto px-6 py-10 md:py-16 space-y-16">
      {/* Top Breadcrumb & Share */}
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
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-[#C77B5B]" />
              <span>Share Series</span>
            </>
          )}
        </button>
      </div>

      {/* Series Hero Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono uppercase font-bold text-[#C77B5B] flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5" /> Short Film Series
            </span>
            <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
            <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60 font-mono">
              {series.seasonInfo || `${episodes.length} Episodes`}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight leading-tight">
            {series.title}
          </h1>

          <p className="text-base text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed font-sans">
            {series.synopsis}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-2 text-xs">
            {(series.tags || []).map((t, idx) => (
              <span
                key={idx}
                className="bg-[#ECE9DD] dark:bg-[#1E2B22] px-2.5 py-0.5 rounded-sm text-[#252923]/80 dark:text-[#F5F3EA]/80 font-mono text-[11px]"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Cover Artwork or Trailer */}
        <div className="lg:col-span-5 relative aspect-[4/3] rounded-sm overflow-hidden bg-black shadow-lg border border-[#252923]/15 dark:border-[#F5F3EA]/15">
          <img
            src={series.coverArtwork || 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80'}
            alt={series.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Trailer Section if available */}
      {series.trailerEmbedUrl && (
        <section className="space-y-4 p-6 sm:p-8 bg-[#FAF8F2] dark:bg-[#1E2B22] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C77B5B]" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
              Official Series Trailer
            </h2>
          </div>
          <div className="relative aspect-video w-full rounded-sm overflow-hidden bg-black shadow-md">
            <iframe
              src={series.trailerEmbedUrl}
              title={`${series.title} Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </section>
      )}

      {/* Series Episode Catalog */}
      <section className="space-y-6">
        <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4 flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
            Published Episodes ({episodes.length})
          </h2>
          <span className="text-xs font-mono text-[#252923]/60 dark:text-[#F5F3EA]/60">
            Sequential Viewing Recommended
          </span>
        </div>

        {episodes.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 font-mono">
            Upcoming episodes currently in post-production.
          </div>
        ) : (
          <div className="space-y-4">
            {episodes.map((ep) => (
              <div
                key={ep.id}
                onClick={() => onSelectEpisode(series.slug, ep.slug)}
                className="group cursor-pointer p-5 sm:p-6 rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 bg-[#FAF8F2] dark:bg-[#1E2B22] hover:border-[#263B30] dark:hover:border-[#C2D77A] transition-all flex flex-col md:flex-row gap-6 items-start"
              >
                {/* Episode Thumbnail */}
                <div className="relative aspect-video w-full md:w-56 shrink-0 overflow-hidden rounded-xs bg-black">
                  <img
                    src={ep.thumbnail || series.coverArtwork || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80'}
                    alt={ep.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="w-8 h-8 rounded-full bg-[#C2D77A] text-[#17211B] flex items-center justify-center shadow-md">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>

                {/* Episode Details */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono text-xs font-bold text-[#C77B5B]">
                      Episode {ep.episodeNumber}
                    </span>
                    {ep.runtime && (
                      <>
                        <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
                        <span className="flex items-center gap-1 text-[#252923]/60 dark:text-[#F5F3EA]/60 font-mono">
                          <Clock className="w-3 h-3" />
                          {ep.runtime}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-serif font-bold text-lg text-[#263B30] dark:text-[#F5F3EA] group-hover:text-[#263B30] dark:group-hover:text-[#C2D77A] transition-colors">
                    {ep.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#252923]/80 dark:text-[#F5F3EA]/75 line-clamp-2 leading-relaxed">
                    {ep.synopsis}
                  </p>

                  <div className="pt-2 text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#C2D77A] inline-flex items-center gap-1">
                    <span>Watch Episode</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </article>
  );
};
