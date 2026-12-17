import React, { useState, useEffect } from 'react';
import { VideoItem } from '../types/journal';
import { getVideoBySlug, getPublishedVideos } from '../services/journalService';
import {
  ArrowLeft,
  Share2,
  Check,
  ExternalLink,
  Clock,
  Sparkles,
  Play,
} from 'lucide-react';

interface JournalVideoDetailPageProps {
  slug: string;
  onBack: () => void;
  onSelectVideo: (slug: string) => void;
}

export const JournalVideoDetailPage: React.FC<JournalVideoDetailPageProps> = ({
  slug,
  onBack,
  onSelectVideo,
}) => {
  const [video, setVideo] = useState<VideoItem | null>(null);
  const [relatedVideos, setRelatedVideos] = useState<VideoItem[]>([]);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadVideo() {
      setLoading(true);
      try {
        const found = await getVideoBySlug(slug);
        const allVideos = await getPublishedVideos();
        if (isMounted) {
          setVideo(found || null);
          setRelatedVideos(allVideos.filter((v) => v.slug !== slug).slice(0, 3));
        }
      } catch (err) {
        console.error('Error fetching video detail:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadVideo();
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

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center font-mono text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
        Loading video monograph...
      </div>
    );
  }

  if (!video) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
          Video Not Found
        </h2>
        <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70">
          The requested video monograph could not be located or may not be published.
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
    <article className="max-w-5xl mx-auto px-6 py-10 md:py-16 space-y-12">
      {/* Top Breadcrumb & Share */}
      <div className="flex items-center justify-between gap-4 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4">
        <button
          onClick={onBack}
          className="text-xs font-medium text-[#263B30] dark:text-[#C2D77A] hover:underline flex items-center gap-1.5 focus-visible:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </button>

        <div className="flex items-center gap-2">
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
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Video Headline Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono uppercase font-bold text-[#C77B5B]">
            Video Monograph
          </span>
          <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
          <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60 uppercase font-mono">
            Platform: {video.platform}
          </span>
          {video.publicationDate && (
            <>
              <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
              <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60">{video.publicationDate}</span>
            </>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight leading-tight">
          {video.title}
        </h1>

        <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
          {(video.tags || []).map((t, idx) => (
            <span
              key={idx}
              className="bg-[#ECE9DD] dark:bg-[#1E2B22] px-2.5 py-0.5 rounded-sm text-[#252923]/80 dark:text-[#F5F3EA]/80 font-mono text-[11px]"
            >
              #{t}
            </span>
          ))}
        </div>
      </div>

      {/* Video Player Embed / Watch Action */}
      <div className="space-y-3">
        <div className="relative aspect-video w-full rounded-sm overflow-hidden bg-black shadow-lg border border-[#252923]/20 dark:border-[#F5F3EA]/15">
          {video.embedUrl ? (
            <iframe
              src={video.embedUrl}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#F5F3EA] space-y-4">
              <p className="text-sm max-w-md">
                Direct embedded player is not configured for this external source.
              </p>
              <a
                href={video.originalUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 bg-[#C2D77A] text-[#17211B] font-semibold text-xs rounded-sm inline-flex items-center gap-2 hover:bg-[#d4e695]"
              >
                <span>Watch on {video.platform}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 px-1">
          <span>High-definition video presentation</span>
          <a
            href={video.originalUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:underline flex items-center gap-1 text-[#263B30] dark:text-[#C2D77A] font-medium"
          >
            <span>Open on {video.platform}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Description & Commentary */}
      <section className="space-y-4 pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
          Overview & Contextual Framing
        </h2>
        <div className="prose prose-sm dark:prose-invert max-w-none text-base text-[#252923]/85 dark:text-[#F5F3EA]/85 leading-relaxed font-sans whitespace-pre-line">
          {video.description}
        </div>
      </section>

      {/* Accompanying Notes / Transcript */}
      {video.transcript && (
        <section className="space-y-4 p-6 sm:p-8 bg-[#FAF8F2] dark:bg-[#1E2B22] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C77B5B]" />
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
              Accompanying Transcript & Timecoded Notes
            </h2>
          </div>
          <div className="font-mono text-xs text-[#252923]/80 dark:text-[#F5F3EA]/80 whitespace-pre-wrap leading-relaxed">
            {video.transcript}
          </div>
        </section>
      )}

      {/* Related Videos */}
      {relatedVideos.length > 0 && (
        <section className="pt-10 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-6">
          <h2 className="text-lg font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
            Related Video Monographs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedVideos.map((rVid) => (
              <div
                key={rVid.id}
                onClick={() => onSelectVideo(rVid.slug)}
                className="group cursor-pointer p-3 rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 bg-[#FAF8F2] dark:bg-[#1E2B22] hover:border-[#263B30] dark:hover:border-[#C2D77A] transition-all"
              >
                <div className="aspect-video relative rounded-xs overflow-hidden bg-black mb-2">
                  <img
                    src={rVid.thumbnail || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80'}
                    alt={rVid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <Play className="w-6 h-6 text-[#C2D77A] fill-current" />
                  </div>
                </div>
                <h4 className="font-serif font-bold text-xs text-[#263B30] dark:text-[#F5F3EA] line-clamp-2 leading-snug">
                  {rVid.title}
                </h4>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
