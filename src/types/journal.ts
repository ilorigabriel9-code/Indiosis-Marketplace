export type ContentType = 'video' | 'film_series' | 'episode' | 'field_note';
export type ContentStatus = 'draft' | 'scheduled' | 'published' | 'archived';

export interface BaseContentItem {
  id: string;
  title: string;
  slug: string;
  status: ContentStatus;
  featured?: boolean;
  tags: string[];
  authorId: string;
  authorEmail?: string;
  publicationDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VideoItem extends BaseContentItem {
  type: 'video';
  description: string;
  platform: 'youtube' | 'vimeo' | 'other';
  originalUrl: string;
  embedUrl?: string;
  videoId?: string;
  thumbnail?: string;
  transcript?: string;
}

export interface FilmSeriesItem extends BaseContentItem {
  type: 'film_series';
  synopsis: string;
  coverArtwork?: string;
  trailerUrl?: string;
  trailerEmbedUrl?: string;
  seasonInfo?: string;
}

export interface EpisodeItem extends BaseContentItem {
  type: 'episode';
  seriesId: string;
  seriesSlug: string;
  episodeNumber: number;
  seasonNumber?: number;
  synopsis: string;
  transcript?: string;
  thumbnail?: string;
  runtime?: string;
  videoSourceType: 'embed' | 'cloudflare_stream';
  externalUrl?: string;
  embedUrl?: string;
  hostedVideoId?: string;
  releaseDate?: string;
  previousEpisodeSlug?: string;
  nextEpisodeSlug?: string;
}

export interface FieldNoteItem extends BaseContentItem {
  type: 'field_note';
  excerpt: string;
  body: string;
  coverImage?: string;
  readingTime?: string;
  relatedItemIds?: string[];
}

export type JournalContent = VideoItem | FilmSeriesItem | EpisodeItem | FieldNoteItem;

export interface AdminUser {
  id: string;
  email: string;
  role: 'admin' | 'super_admin';
  name?: string;
  createdAt: string;
}
