import React, { useState, useEffect, useMemo } from 'react';
import {
  VideoItem,
  FilmSeriesItem,
  EpisodeItem,
  FieldNoteItem,
  JournalContent,
} from '../types/journal';
import {
  getPublishedVideos,
  getPublishedFilmSeries,
  getPublishedEpisodes,
  getPublishedFieldNotes,
} from '../services/journalService';
import {
  Search,
  Play,
  Film,
  FileText,
  Clock,
  ArrowRight,
  ExternalLink,
  SlidersHorizontal,
} from 'lucide-react';

interface JournalPageProps {
  onNavigateToVideo: (slug: string) => void;
  onNavigateToSeries: (slug: string) => void;
  onNavigateToEpisode: (seriesSlug: string, episodeSlug: string) => void;
  onNavigateToNote: (slug: string) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  onNavigateToVideo,
  onNavigateToSeries,
  onNavigateToEpisode,
  onNavigateToNote,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'watch' | 'films' | 'notes'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [filmSeries, setFilmSeries] = useState<FilmSeriesItem[]>([]);
  const [episodes, setEpisodes] = useState<EpisodeItem[]>([]);
  const [fieldNotes, setFieldNotes] = useState<FieldNoteItem[]>([]);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      try {
        const [vids, series, eps, notes] = await Promise.all([
          getPublishedVideos(),
          getPublishedFilmSeries(),
          getPublishedEpisodes(),
          getPublishedFieldNotes(),
        ]);
        if (isMounted) {
          setVideos(vids);
          setFilmSeries(series);
          setEpisodes(eps);
          setFieldNotes(notes);
        }
      } catch (err) {
        console.error('Failed to load journal content:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Collect all unique tags across published items
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    [...videos, ...filmSeries, ...episodes, ...fieldNotes].forEach((item) => {
      (item.tags || []).forEach((t) => tagsSet.add(t));
    });
    return Array.from(tagsSet);
  }, [videos, filmSeries, episodes, fieldNotes]);

  // Combine items according to active tab
  const items = useMemo(() => {
    let combined: JournalContent[] = [];
    if (activeTab === 'all') {
      combined = [...videos, ...filmSeries, ...fieldNotes];
    } else if (activeTab === 'watch') {
      combined = videos;
    } else if (activeTab === 'films') {
      combined = filmSeries;
    } else if (activeTab === 'notes') {
      combined = fieldNotes;
    }

    return combined.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.type === 'video' && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.type === 'film_series' && item.synopsis.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.type === 'field_note' && item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTag = selectedTag === 'all' || (item.tags || []).includes(selectedTag);

      return matchesSearch && matchesTag;
    });
  }, [activeTab, searchQuery, selectedTag, videos, filmSeries, fieldNotes]);

  // Featured Item (first item with featured=true, or first overall)
  const featuredItem = useMemo(() => {
    return (
      videos.find((v) => v.featured) ||
      filmSeries.find((s) => s.featured) ||
      fieldNotes.find((n) => n.featured) ||
      items[0]
    );
  }, [videos, filmSeries, fieldNotes, items]);

  const handleItemClick = (item: JournalContent) => {
    if (item.type === 'video') {
      onNavigateToVideo(item.slug);
    } else if (item.type === 'film_series') {
      onNavigateToSeries(item.slug);
    } else if (item.type === 'episode') {
      onNavigateToEpisode(item.seriesSlug, item.slug);
    } else if (item.type === 'field_note') {
      onNavigateToNote(item.slug);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 space-y-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-8">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C2D77A]" aria-hidden="true" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
              Editorial Studio & Cinema
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight">
            Journal & Films
          </h1>
          <p className="text-base text-[#252923]/85 dark:text-[#F5F3EA]/80 leading-relaxed font-sans">
            Cinematic investigations, video monographs, and field notes exploring circular transformation, industrial symbiosis, and regenerative materials across Africa and the global south.
          </p>
        </div>

        <div className="shrink-0">
          <a
            href="#admin/login"
            className="text-xs font-mono text-[#252923]/60 dark:text-[#F5F3EA]/60 hover:text-[#263B30] dark:hover:text-[#C2D77A] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm px-3 py-1.5 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Publishing Access</span>
            <ExternalLink className="w-3 h-3 text-[#C77B5B]" />
          </a>
        </div>
      </div>

      {/* Featured Hero Banner */}
      {featuredItem && !searchQuery && selectedTag === 'all' && (
        <section
          onClick={() => handleItemClick(featuredItem)}
          className="group relative cursor-pointer overflow-hidden rounded-sm border border-[#252923]/15 dark:border-[#F5F3EA]/15 bg-[#FAF8F2] dark:bg-[#1E2B22] p-6 sm:p-10 transition-all hover:border-[#263B30] dark:hover:border-[#C2D77A]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono uppercase font-bold text-[#C77B5B]">
                  Featured {featuredItem.type.replace('_', ' ')}
                </span>
                <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
                <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60">
                  {featuredItem.publicationDate || 'Latest'}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#263B30] dark:text-[#F5F3EA] group-hover:text-[#263B30] dark:group-hover:text-[#C2D77A] transition-colors leading-tight">
                {featuredItem.title}
              </h2>

              <p className="text-sm text-[#252923]/80 dark:text-[#F5F3EA]/75 line-clamp-3 leading-relaxed">
                {featuredItem.type === 'video'
                  ? featuredItem.description
                  : featuredItem.type === 'film_series'
                  ? featuredItem.synopsis
                  : featuredItem.type === 'field_note'
                  ? featuredItem.excerpt
                  : ''}
              </p>

              <div className="pt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#C2D77A]">
                <span>
                  {featuredItem.type === 'video'
                    ? 'Watch Video Monograph'
                    : featuredItem.type === 'film_series'
                    ? 'Explore Film Series'
                    : 'Read Full Note'}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-video overflow-hidden rounded-sm bg-[#ECE9DD] dark:bg-[#17211B] border border-[#252923]/10 dark:border-[#F5F3EA]/10">
              <img
                src={
                  (featuredItem.type === 'video' && featuredItem.thumbnail) ||
                  (featuredItem.type === 'film_series' && featuredItem.coverArtwork) ||
                  (featuredItem.type === 'field_note' && featuredItem.coverImage) ||
                  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80'
                }
                alt={featuredItem.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#263B30]/30 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-[#C2D77A] text-[#17211B] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  {featuredItem.type === 'field_note' ? (
                    <FileText className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  )}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter and Search Bar */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Tabs */}
          <div className="md:col-span-7 flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Library' },
              { id: 'watch', label: 'Watch (Videos)', icon: Play },
              { id: 'films', label: 'Short Films', icon: Film },
              { id: 'notes', label: 'Field Notes', icon: FileText },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors flex items-center gap-1.5 focus-visible:outline-none ${
                    isActive
                      ? 'bg-[#263B30] dark:bg-[#C2D77A] text-[#F5F3EA] dark:text-[#17211B] ring-1 ring-[#C2D77A] font-semibold'
                      : 'bg-[#ECE9DD] dark:bg-[#1E2B22] text-[#252923]/80 dark:text-[#F5F3EA]/70 hover:bg-[#E6E1D1] dark:hover:bg-[#263B30]'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#C77B5B] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search videos, films, or notes..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-[#F5F3EA] dark:bg-[#1E2B22] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-[#252923] dark:text-[#F5F3EA] placeholder:text-[#252923]/50 dark:placeholder:text-[#F5F3EA]/40"
            />
          </div>
        </div>

        {/* Tag Filters */}
        {allTags.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 text-xs">
            <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60 text-[11px] font-mono shrink-0 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-[#C77B5B]" /> Topics:
            </span>
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-2.5 py-1 rounded-sm text-xs transition-colors shrink-0 ${
                selectedTag === 'all'
                  ? 'bg-[#263B30] text-[#C2D77A] font-medium'
                  : 'bg-[#ECE9DD] dark:bg-[#1E2B22] text-[#252923]/70 dark:text-[#F5F3EA]/70 hover:text-[#263B30]'
              }`}
            >
              All Topics
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-2.5 py-1 rounded-sm text-xs transition-colors shrink-0 ${
                  selectedTag === tag
                    ? 'bg-[#263B30] text-[#C2D77A] font-medium'
                    : 'bg-[#ECE9DD] dark:bg-[#1E2B22] text-[#252923]/70 dark:text-[#F5F3EA]/70 hover:text-[#263B30]'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Grid */}
      {loading ? (
        <div className="py-24 text-center text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 font-mono">
          Loading library publications...
        </div>
      ) : items.length === 0 ? (
        <div className="py-24 text-center space-y-3 bg-[#FAF8F2] dark:bg-[#1E2B22]/50 border border-[#252923]/10 dark:border-[#F5F3EA]/10 p-8 rounded-sm">
          <p className="text-sm font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
            No publications matched your query.
          </p>
          <p className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
            Try adjusting your search keywords or topic filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedTag('all');
              setActiveTab('all');
            }}
            className="text-xs text-[#C77B5B] hover:underline font-medium"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const isVideo = item.type === 'video';
            const isFilmSeries = item.type === 'film_series';
            const isNote = item.type === 'field_note';

            const cover =
              (isVideo && item.thumbnail) ||
              (isFilmSeries && item.coverArtwork) ||
              (isNote && item.coverImage) ||
              'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80';

            return (
              <article
                key={item.id}
                onClick={() => handleItemClick(item)}
                className="group cursor-pointer rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 bg-[#FAF8F2] dark:bg-[#1E2B22] overflow-hidden flex flex-col justify-between transition-all hover:border-[#263B30] dark:hover:border-[#C2D77A] hover:shadow-sm"
              >
                <div>
                  {/* Thumbnail / Media Header */}
                  <div className="relative aspect-video overflow-hidden bg-[#ECE9DD] dark:bg-[#17211B]">
                    <img
                      src={cover}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-xs text-[10px] font-mono uppercase tracking-wider font-semibold bg-[#263B30] text-[#C2D77A] shadow-xs">
                        {isVideo ? 'Video' : isFilmSeries ? 'Film Series' : 'Field Note'}
                      </span>
                    </div>

                    {(isVideo || isFilmSeries) && (
                      <div className="absolute inset-0 bg-[#263B30]/20 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                        <span className="w-10 h-10 rounded-full bg-[#C2D77A] text-[#17211B] flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Info */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs">
                      {isNote && item.readingTime && (
                        <span className="flex items-center gap-1 text-[#263B30] dark:text-[#C2D77A] font-mono text-[11px]">
                          <Clock className="w-3 h-3 text-[#C77B5B]" />
                          {item.readingTime}
                        </span>
                      )}
                      {isFilmSeries && item.seasonInfo && (
                        <span className="font-mono text-[11px] text-[#C77B5B] font-medium">
                          {item.seasonInfo}
                        </span>
                      )}
                      {isVideo && item.platform && (
                        <span className="font-mono text-[11px] text-[#252923]/60 dark:text-[#F5F3EA]/60 uppercase">
                          {item.platform}
                        </span>
                      )}
                      {item.publicationDate && (
                        <>
                          <span aria-hidden="true" className="text-[#252923]/30 dark:text-[#F5F3EA]/30">·</span>
                          <span className="text-[11px] text-[#252923]/60 dark:text-[#F5F3EA]/60">
                            {item.publicationDate}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-serif font-bold text-base text-[#263B30] dark:text-[#F5F3EA] group-hover:text-[#263B30] dark:group-hover:text-[#C2D77A] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#252923]/80 dark:text-[#F5F3EA]/75 line-clamp-2 leading-relaxed">
                      {isVideo
                        ? item.description
                        : isFilmSeries
                        ? item.synopsis
                        : isNote
                        ? item.excerpt
                        : ''}
                    </p>
                  </div>
                </div>

                {/* Footer Tag List */}
                <div className="p-5 pt-0 border-t border-[#252923]/8 dark:border-[#F5F3EA]/10 flex items-center justify-between text-[11px] text-[#252923]/60 dark:text-[#F5F3EA]/60 mt-4">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(item.tags || []).slice(0, 2).map((t, idx) => (
                      <span key={idx} className="text-[#C77B5B]">#{t}</span>
                    ))}
                  </div>
                  <span className="font-semibold text-[#263B30] dark:text-[#C2D77A] flex items-center gap-1">
                    <span>Inspect</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
