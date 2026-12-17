import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  ContentType,
  ContentStatus,
  JournalContent,
  VideoItem,
  FilmSeriesItem,
  EpisodeItem,
  FieldNoteItem,
} from '../types/journal';
import {
  createJournalItem,
  updateJournalItem,
  getAllAdminContent,
  getPublishedFilmSeries,
} from '../services/journalService';
import { parseVideoUrl, checkCloudflareStreamConfig } from '../services/videoService';
import {
  ArrowLeft,
  Save,
  Send,
  Eye,
  Play,
  Film,
  FileText,
  AlertCircle,
  CheckCircle,
  Sparkles,
  Link as LinkIcon,
  HelpCircle,
  Clock,
  Calendar,
} from 'lucide-react';
import DOMPurify from 'dompurify';

interface AdminContentEditorPageProps {
  editId?: string;
  onBack: () => void;
  onSuccess: () => void;
}

export const AdminContentEditorPage: React.FC<AdminContentEditorPageProps> = ({
  editId,
  onBack,
  onSuccess,
}) => {
  const { user } = useAuth();

  // Content type
  const [contentType, setContentType] = useState<ContentType>('video');

  // Shared fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [tags, setTags] = useState('');
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<ContentStatus>('draft');
  const [publicationDate, setPublicationDate] = useState(
    new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })
  );

  // Video specific
  const [videoUrl, setVideoUrl] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [videoThumbnail, setVideoThumbnail] = useState('');
  const [videoTranscript, setVideoTranscript] = useState('');

  // Film Series specific
  const [seriesSynopsis, setSeriesSynopsis] = useState('');
  const [seriesCover, setSeriesCover] = useState('');
  const [seriesTrailerUrl, setSeriesTrailerUrl] = useState('');
  const [seriesSeasonInfo, setSeriesSeasonInfo] = useState('Season 1');

  // Episode specific
  const [selectedSeriesId, setSelectedSeriesId] = useState('');
  const [episodeNumber, setEpisodeNumber] = useState(1);
  const [episodeSeasonNumber, setEpisodeSeasonNumber] = useState(1);
  const [episodeSynopsis, setEpisodeSynopsis] = useState('');
  const [episodeRuntime, setEpisodeRuntime] = useState('15 min');
  const [episodeThumbnail, setEpisodeThumbnail] = useState('');
  const [episodeVideoUrl, setEpisodeVideoUrl] = useState('');
  const [episodeTranscript, setEpisodeTranscript] = useState('');
  const [availableSeries, setAvailableSeries] = useState<FilmSeriesItem[]>([]);

  // Field Note specific
  const [noteExcerpt, setNoteExcerpt] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [noteCover, setNoteCover] = useState('');
  const [noteReadingTime, setNoteReadingTime] = useState('5 min read');

  // Cloudflare Stream tab / upload workflow
  const [activeVideoWorkflow, setActiveVideoWorkflow] = useState<'social' | 'stream'>('social');
  const streamConfig = checkCloudflareStreamConfig();

  // State & Status
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  // Load series choices
  useEffect(() => {
    async function loadSeries() {
      try {
        const series = await getPublishedFilmSeries();
        setAvailableSeries(series);
        if (series.length > 0 && !selectedSeriesId) {
          setSelectedSeriesId(series[0].id);
        }
      } catch (err) {
        console.error('Failed to load series list:', err);
      }
    }
    loadSeries();
  }, [selectedSeriesId]);

  // Load item if in edit mode
  useEffect(() => {
    if (!editId) return;
    setLoading(true);
    async function fetchItem() {
      try {
        const all = await getAllAdminContent();
        const found = all.find((i) => i.id === editId);
        if (found) {
          setContentType(found.type);
          setTitle(found.title);
          setSlug(found.slug);
          setTags((found.tags || []).join(', '));
          setFeatured(!!found.featured);
          setStatus(found.status);
          setPublicationDate(found.publicationDate || '');

          if (found.type === 'video') {
            setVideoUrl(found.originalUrl || '');
            setVideoDescription(found.description || '');
            setVideoThumbnail(found.thumbnail || '');
            setVideoTranscript(found.transcript || '');
          } else if (found.type === 'film_series') {
            setSeriesSynopsis(found.synopsis || '');
            setSeriesCover(found.coverArtwork || '');
            setSeriesTrailerUrl(found.trailerUrl || '');
            setSeriesSeasonInfo(found.seasonInfo || '');
          } else if (found.type === 'episode') {
            setSelectedSeriesId(found.seriesId);
            setEpisodeNumber(found.episodeNumber || 1);
            setEpisodeSeasonNumber(found.seasonNumber || 1);
            setEpisodeSynopsis(found.synopsis || '');
            setEpisodeRuntime(found.runtime || '');
            setEpisodeThumbnail(found.thumbnail || '');
            setEpisodeVideoUrl(found.externalUrl || '');
            setEpisodeTranscript(found.transcript || '');
          } else if (found.type === 'field_note') {
            setNoteExcerpt(found.excerpt || '');
            setNoteBody(found.body || '');
            setNoteCover(found.coverImage || '');
            setNoteReadingTime(found.readingTime || '');
          }
        }
      } catch (err: any) {
        setError('Error loading item: ' + err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchItem();
  }, [editId]);

  // Auto-generate slug from title if user hasn't typed a custom slug
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editId) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      setSlug(generated);
    }
  };

  // Video parsing preview
  const parsedVideo = parseVideoUrl(contentType === 'episode' ? episodeVideoUrl : videoUrl);

  // Form Validation
  const validateForm = (): boolean => {
    setError(null);
    if (!title.trim()) {
      setError('Title is required.');
      return false;
    }
    if (!slug.trim()) {
      setError('Slug is required.');
      return false;
    }
    if (contentType === 'video') {
      if (!videoUrl.trim()) {
        setError('Please provide a video URL.');
        return false;
      }
      if (!videoDescription.trim()) {
        setError('Please provide a description for the video monograph.');
        return false;
      }
    } else if (contentType === 'film_series') {
      if (!seriesSynopsis.trim()) {
        setError('Please provide a synopsis for the film series.');
        return false;
      }
    } else if (contentType === 'episode') {
      if (!selectedSeriesId) {
        setError('Please select a parent Film Series for this episode.');
        return false;
      }
      if (!episodeSynopsis.trim()) {
        setError('Please provide a synopsis for the episode.');
        return false;
      }
    } else if (contentType === 'field_note') {
      if (!noteExcerpt.trim()) {
        setError('Please provide an executive excerpt for the Field Note.');
        return false;
      }
      if (!noteBody.trim()) {
        setError('Please provide the main body text for the Field Note.');
        return false;
      }
    }
    return true;
  };

  // Save or Publish
  const handleSave = async (overrideStatus?: ContentStatus) => {
    if (!validateForm()) return;
    if (!user) {
      setError('You must be signed in as an administrator.');
      return;
    }

    setSaving(true);
    setError(null);
    setSuccessMessage(null);

    const targetStatus = overrideStatus || status;
    const tagList = tags
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    try {
      if (contentType === 'video') {
        const payload: Omit<VideoItem, 'id' | 'createdAt' | 'updatedAt'> = {
          type: 'video',
          title: title.trim(),
          slug: slug.trim(),
          description: videoDescription.trim(),
          platform: parsedVideo.platform,
          originalUrl: videoUrl.trim(),
          embedUrl: parsedVideo.embedUrl || '',
          videoId: parsedVideo.videoId || '',
          thumbnail: videoThumbnail.trim() || parsedVideo.thumbnailUrl || '',
          transcript: videoTranscript.trim(),
          tags: tagList,
          featured,
          status: targetStatus,
          publicationDate: publicationDate.trim(),
          authorId: user.uid,
          authorEmail: user.email || '',
        };

        if (editId) {
          await updateJournalItem('video', editId, payload);
        } else {
          await createJournalItem('video', payload);
        }
      } else if (contentType === 'film_series') {
        const parsedTrailer = parseVideoUrl(seriesTrailerUrl);
        const payload: Omit<FilmSeriesItem, 'id' | 'createdAt' | 'updatedAt'> = {
          type: 'film_series',
          title: title.trim(),
          slug: slug.trim(),
          synopsis: seriesSynopsis.trim(),
          coverArtwork: seriesCover.trim(),
          trailerUrl: seriesTrailerUrl.trim(),
          trailerEmbedUrl: parsedTrailer.embedUrl || '',
          seasonInfo: seriesSeasonInfo.trim(),
          tags: tagList,
          featured,
          status: targetStatus,
          publicationDate: publicationDate.trim(),
          authorId: user.uid,
          authorEmail: user.email || '',
        };

        if (editId) {
          await updateJournalItem('film_series', editId, payload);
        } else {
          await createJournalItem('film_series', payload);
        }
      } else if (contentType === 'episode') {
        const parentSeries = availableSeries.find((s) => s.id === selectedSeriesId);
        const parsedEpVideo = parseVideoUrl(episodeVideoUrl);
        const payload: Omit<EpisodeItem, 'id' | 'createdAt' | 'updatedAt'> = {
          type: 'episode',
          seriesId: selectedSeriesId,
          seriesSlug: parentSeries?.slug || 'series',
          episodeNumber: Number(episodeNumber),
          seasonNumber: Number(episodeSeasonNumber),
          title: title.trim(),
          slug: slug.trim(),
          synopsis: episodeSynopsis.trim(),
          transcript: episodeTranscript.trim(),
          thumbnail: episodeThumbnail.trim(),
          runtime: episodeRuntime.trim(),
          videoSourceType: 'embed',
          externalUrl: episodeVideoUrl.trim(),
          embedUrl: parsedEpVideo.embedUrl || '',
          tags: tagList,
          featured,
          status: targetStatus,
          authorId: user.uid,
          authorEmail: user.email || '',
        };

        if (editId) {
          await updateJournalItem('episode', editId, payload);
        } else {
          await createJournalItem('episode', payload);
        }
      } else if (contentType === 'field_note') {
        const payload: Omit<FieldNoteItem, 'id' | 'createdAt' | 'updatedAt'> = {
          type: 'field_note',
          title: title.trim(),
          slug: slug.trim(),
          excerpt: noteExcerpt.trim(),
          body: noteBody.trim(),
          coverImage: noteCover.trim(),
          readingTime: noteReadingTime.trim(),
          tags: tagList,
          featured,
          status: targetStatus,
          publicationDate: publicationDate.trim(),
          authorId: user.uid,
          authorEmail: user.email || '',
        };

        if (editId) {
          await updateJournalItem('field_note', editId, payload);
        } else {
          await createJournalItem('field_note', payload);
        }
      }

      setSuccessMessage(
        `Successfully saved content as ${targetStatus.toUpperCase()}!`
      );
      setTimeout(() => {
        onSuccess();
      }, 1000);
    } catch (err: any) {
      setError('Save operation failed: ' + (err.message || 'Unknown error'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 md:py-14 space-y-8 animate-fadeIn">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-4 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-4">
        <button
          onClick={onBack}
          className="text-xs font-medium text-[#263B30] dark:text-[#C2D77A] hover:underline flex items-center gap-1.5 focus-visible:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewOpen(true)}
            className="px-3.5 py-2 text-xs font-semibold text-[#263B30] dark:text-[#F5F3EA] bg-[#ECE9DD] dark:bg-[#1E2B22] hover:bg-[#E6E1D1] dark:hover:bg-[#263B30] rounded-sm flex items-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-[#C77B5B]" />
            <span>Live Preview</span>
          </button>
        </div>
      </div>

      {/* Editor Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA]">
          {editId ? 'Edit Publishing Record' : 'Create New Editorial Publication'}
        </h1>
        <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 mt-1">
          Publish directly to the live Journal and Video Monograph library.
        </p>
      </div>

      {/* Notification banners */}
      {error && (
        <div className="p-3 bg-rose-950/20 border border-rose-600/30 rounded-sm text-xs text-rose-800 dark:text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3 bg-emerald-950/20 border border-emerald-600/30 rounded-sm text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Step 1: Content Type Selection */}
      {!editId && (
        <div className="space-y-2">
          <label className="block text-xs font-mono uppercase tracking-wider text-[#263B30] dark:text-[#C2D77A] font-semibold">
            1. Select Content Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { id: 'video', label: 'Video Monograph', icon: Play, desc: 'YouTube or Vimeo' },
              { id: 'film_series', label: 'Film Series', icon: Film, desc: 'Parent documentary' },
              { id: 'episode', label: 'Series Episode', icon: Film, desc: 'Chapter in series' },
              { id: 'field_note', label: 'Field Note', icon: FileText, desc: 'Short-form essay' },
            ].map((t) => {
              const Icon = t.icon;
              const isSelected = contentType === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setContentType(t.id as ContentType)}
                  className={`p-3.5 rounded-sm border text-left transition-all ${
                    isSelected
                      ? 'bg-[#263B30] text-[#F5F3EA] border-[#263B30] ring-1 ring-[#C2D77A]'
                      : 'bg-[#FAF8F2] dark:bg-[#1E2B22] border-[#252923]/15 dark:border-[#F5F3EA]/15 text-[#252923] dark:text-[#F5F3EA] hover:border-[#263B30]'
                  }`}
                >
                  <Icon className={`w-4 h-4 mb-2 ${isSelected ? 'text-[#C2D77A]' : 'text-[#C77B5B]'}`} />
                  <div className="font-bold">{t.label}</div>
                  <div className={`text-[11px] ${isSelected ? 'text-[#F5F3EA]/70' : 'text-[#252923]/60 dark:text-[#F5F3EA]/60'}`}>
                    {t.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Main Metadata Form */}
      <div className="bg-[#FAF8F2] dark:bg-[#1E2B22] p-6 sm:p-8 rounded-sm border border-[#252923]/15 dark:border-[#F5F3EA]/15 space-y-6 text-xs">
        {/* Title */}
        <div>
          <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
            Publication Title <span className="text-[#C77B5B]">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g. Thermodynamic Limits of Mechanical Polymer Recycling"
            className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-sm text-[#252923] dark:text-[#F5F3EA]"
          />
        </div>

        {/* Slug */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
              URL Slug <span className="text-[#C77B5B]">*</span>
            </label>
            <div className="flex items-center gap-1.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm px-2.5">
              <span className="text-[#252923]/40 dark:text-[#F5F3EA]/40 font-mono text-[11px]">/journal/</span>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                placeholder="thermodynamic-limits"
                className="w-full py-2 bg-transparent focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA] font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
              Topic Tags (comma-separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Polymers, Industrial Symbiosis, Lagos"
              className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-xs text-[#252923] dark:text-[#F5F3EA]"
            />
          </div>
        </div>

        {/* TYPE SPECIFIC FIELDS */}

        {/* A. VIDEO FIELDS */}
        {contentType === 'video' && (
          <div className="space-y-4 pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10">
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4 text-[#C77B5B]" />
              <span className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA]">
                Video Stream & Social Embed
              </span>
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Video URL (YouTube or Vimeo) <span className="text-[#C77B5B]">*</span>
              </label>
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/..."
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-xs text-[#252923] dark:text-[#F5F3EA]"
              />
              {parsedVideo.isValid && (
                <p className="text-emerald-700 dark:text-emerald-400 text-[11px] mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  <span>Valid {parsedVideo.platform.toUpperCase()} embed detected. Video ID: {parsedVideo.videoId}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Custom Thumbnail URL (optional)
                </label>
                <input
                  type="text"
                  value={videoThumbnail}
                  onChange={(e) => setVideoThumbnail(e.target.value)}
                  placeholder="Leave empty to use automatic high-res provider thumbnail"
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-xs text-[#252923] dark:text-[#F5F3EA]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Publication Date
                </label>
                <input
                  type="text"
                  value={publicationDate}
                  onChange={(e) => setPublicationDate(e.target.value)}
                  placeholder="e.g. October 24, 2026"
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-xs text-[#252923] dark:text-[#F5F3EA]"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Monograph Description <span className="text-[#C77B5B]">*</span>
              </label>
              <textarea
                rows={4}
                value={videoDescription}
                onChange={(e) => setVideoDescription(e.target.value)}
                placeholder="Explain the technical context, methodologies, and findings explored in this video..."
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-xs text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Accompanying Transcript / Timestamped Notes (optional)
              </label>
              <textarea
                rows={4}
                value={videoTranscript}
                onChange={(e) => setVideoTranscript(e.target.value)}
                placeholder="00:00 — Introduction&#10;03:20 — Thermodynamic analysis..."
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-xs font-mono text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>
          </div>
        )}

        {/* B. FILM SERIES FIELDS */}
        {contentType === 'film_series' && (
          <div className="space-y-4 pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#C77B5B]" />
              <span className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA]">
                Short Film Series Properties
              </span>
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Series Synopsis <span className="text-[#C77B5B]">*</span>
              </label>
              <textarea
                rows={4}
                value={seriesSynopsis}
                onChange={(e) => setSeriesSynopsis(e.target.value)}
                placeholder="Overview of the documentary inquiry and narrative arc..."
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-xs text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Cover Artwork URL
                </label>
                <input
                  type="text"
                  value={seriesCover}
                  onChange={(e) => setSeriesCover(e.target.value)}
                  placeholder="https://... cover image"
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Season Information
                </label>
                <input
                  type="text"
                  value={seriesSeasonInfo}
                  onChange={(e) => setSeriesSeasonInfo(e.target.value)}
                  placeholder="e.g. Season 1 (3 Episodes)"
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Official Trailer URL (optional)
              </label>
              <input
                type="text"
                value={seriesTrailerUrl}
                onChange={(e) => setSeriesTrailerUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>
          </div>
        )}

        {/* C. EPISODE FIELDS */}
        {contentType === 'episode' && (
          <div className="space-y-4 pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10">
            <div className="flex items-center gap-2">
              <Film className="w-4 h-4 text-[#C77B5B]" />
              <span className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA]">
                Episode Details
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Parent Series <span className="text-[#C77B5B]">*</span>
                </label>
                <select
                  value={selectedSeriesId}
                  onChange={(e) => setSelectedSeriesId(e.target.value)}
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
                >
                  {availableSeries.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Episode Number <span className="text-[#C77B5B]">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  value={episodeNumber}
                  onChange={(e) => setEpisodeNumber(Number(e.target.value))}
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Runtime (e.g. 14 min)
                </label>
                <input
                  type="text"
                  value={episodeRuntime}
                  onChange={(e) => setEpisodeRuntime(e.target.value)}
                  placeholder="14 min"
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Episode Video Stream URL <span className="text-[#C77B5B]">*</span>
              </label>
              <input
                type="text"
                value={episodeVideoUrl}
                onChange={(e) => setEpisodeVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or Vimeo"
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Episode Synopsis <span className="text-[#C77B5B]">*</span>
              </label>
              <textarea
                rows={3}
                value={episodeSynopsis}
                onChange={(e) => setEpisodeSynopsis(e.target.value)}
                placeholder="Concise overview of this episode..."
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Episode Transcript or Notes (optional)
              </label>
              <textarea
                rows={3}
                value={episodeTranscript}
                onChange={(e) => setEpisodeTranscript(e.target.value)}
                placeholder="Full transcript or key operational timestamps..."
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs font-mono text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>
          </div>
        )}

        {/* D. FIELD NOTE FIELDS */}
        {contentType === 'field_note' && (
          <div className="space-y-4 pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#C77B5B]" />
              <span className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA]">
                Field Note Editorial Writing
              </span>
            </div>

            <div>
              <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                Executive Excerpt (1–2 sentences) <span className="text-[#C77B5B]">*</span>
              </label>
              <textarea
                rows={2}
                value={noteExcerpt}
                onChange={(e) => setNoteExcerpt(e.target.value)}
                placeholder="High-level systemic summary of the essay..."
                className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Estimated Reading Time
                </label>
                <input
                  type="text"
                  value={noteReadingTime}
                  onChange={(e) => setNoteReadingTime(e.target.value)}
                  placeholder="5 min read"
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Cover Image URL (optional)
                </label>
                <input
                  type="text"
                  value={noteCover}
                  onChange={(e) => setNoteCover(e.target.value)}
                  placeholder="https://..."
                  className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
                />
              </div>
            </div>

            {/* Markdown toolbar */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA]">
                  Article Body (Markdown Supported) <span className="text-[#C77B5B]">*</span>
                </label>
                <div className="flex items-center gap-1 text-[11px] font-mono text-[#252923]/60 dark:text-[#F5F3EA]/60">
                  <button
                    type="button"
                    onClick={() => setNoteBody((prev) => prev + '\n## Section Heading\n')}
                    className="px-1.5 py-0.5 bg-[#ECE9DD] dark:bg-[#17211B] rounded-xs hover:text-[#263B30]"
                  >
                    H2
                  </button>
                  <button
                    type="button"
                    onClick={() => setNoteBody((prev) => prev + '\n### Sub-heading\n')}
                    className="px-1.5 py-0.5 bg-[#ECE9DD] dark:bg-[#17211B] rounded-xs hover:text-[#263B30]"
                  >
                    H3
                  </button>
                  <button
                    type="button"
                    onClick={() => setNoteBody((prev) => prev + '**bold text**')}
                    className="px-1.5 py-0.5 bg-[#ECE9DD] dark:bg-[#17211B] rounded-xs hover:text-[#263B30]"
                  >
                    B
                  </button>
                  <button
                    type="button"
                    onClick={() => setNoteBody((prev) => prev + '\n> Blockquote\n')}
                    className="px-1.5 py-0.5 bg-[#ECE9DD] dark:bg-[#17211B] rounded-xs hover:text-[#263B30]"
                  >
                    Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => setNoteBody((prev) => prev + '\n- Item one\n- Item two\n')}
                    className="px-1.5 py-0.5 bg-[#ECE9DD] dark:bg-[#17211B] rounded-xs hover:text-[#263B30]"
                  >
                    List
                  </button>
                </div>
              </div>

              <textarea
                rows={10}
                value={noteBody}
                onChange={(e) => setNoteBody(e.target.value)}
                placeholder="Write your research essay or observations here. Supports standard markdown formatting..."
                className="w-full p-3 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs leading-relaxed font-sans text-[#252923] dark:text-[#F5F3EA]"
              />
            </div>
          </div>
        )}

        {/* Step 3: Status & Featured Controls */}
        <div className="pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div>
            <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
              Publication Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ContentStatus)}
              className="w-full p-2.5 bg-[#F5F3EA] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none text-xs text-[#252923] dark:text-[#F5F3EA]"
            >
              <option value="draft">Save as Draft (Private)</option>
              <option value="published">Publish to Public Journal</option>
              <option value="scheduled">Scheduled for Publication</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="sm:col-span-2 flex items-center gap-3 pt-4 sm:pt-0">
            <input
              type="checkbox"
              id="featured-toggle"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 rounded text-[#263B30] focus:ring-[#C2D77A]"
            />
            <label htmlFor="featured-toggle" className="text-xs text-[#252923] dark:text-[#F5F3EA] cursor-pointer">
              <strong>Spotlight as Featured Content:</strong> Highlight this item in the primary hero slot of the Journal.
            </label>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 hover:underline"
        >
          Discard changes and return
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('draft')}
            className="flex-1 sm:flex-initial px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#263B30] dark:text-[#F5F3EA] bg-[#ECE9DD] dark:bg-[#1E2B22] hover:bg-[#E6E1D1] dark:hover:bg-[#263B30] rounded-sm transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4 text-[#C77B5B]" />
            <span>Save as Draft</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('published')}
            className="flex-1 sm:flex-initial px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] rounded-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <Send className="w-4 h-4" />
            <span>{saving ? 'Publishing...' : 'Publish Immediately'}</span>
          </button>
        </div>
      </div>

      {/* Live Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 z-50 bg-[#263B30]/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center overflow-y-auto">
          <div className="bg-[#FAF8F2] dark:bg-[#17211B] border border-[#252923]/20 dark:border-[#F5F3EA]/20 max-w-3xl w-full p-6 sm:p-8 rounded-sm shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-3">
              <span className="text-xs font-mono uppercase font-bold text-[#C77B5B]">
                Public Presentation Preview ({contentType.toUpperCase()})
              </span>
              <button
                onClick={() => setPreviewOpen(false)}
                className="text-xs font-mono uppercase underline text-[#252923]/60 dark:text-[#F5F3EA]/60 hover:text-[#263B30]"
              >
                Close Preview
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#263B30] dark:text-[#F5F3EA]">
                {title || 'Untitled Publication'}
              </h2>

              {contentType === 'video' && parsedVideo.embedUrl && (
                <div className="aspect-video w-full rounded-sm overflow-hidden bg-black">
                  <iframe src={parsedVideo.embedUrl} title={title} className="w-full h-full border-0" />
                </div>
              )}

              {contentType === 'field_note' && (
                <div
                  className="prose prose-sm dark:prose-invert max-w-none text-sm text-[#252923]/85 dark:text-[#F5F3EA]/85"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(noteBody.replace(/\n/g, '<br/>')),
                  }}
                />
              )}

              <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70">
                {videoDescription || seriesSynopsis || episodeSynopsis || noteExcerpt}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
