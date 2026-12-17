/**
 * Video service providing validation, embed generation for social platforms (Workflow A),
 * and Cloudflare Stream architecture for original films (Workflow B).
 */

export interface ParsedVideoInfo {
  platform: 'youtube' | 'vimeo' | 'other';
  videoId?: string;
  embedUrl?: string;
  originalUrl: string;
  thumbnailUrl?: string;
  isValid: boolean;
  canEmbed: boolean;
  errorMessage?: string;
}

/**
 * Workflow A: Extract and validate YouTube and Vimeo videos
 */
export function parseVideoUrl(rawUrl: string): ParsedVideoInfo {
  const url = (rawUrl || '').trim();
  if (!url) {
    return { platform: 'other', originalUrl: '', isValid: false, canEmbed: false };
  }

  // 1. YouTube
  // Matches: youtube.com/watch?v=ID, youtu.be/ID, youtube.com/embed/ID, youtube.com/shorts/ID
  const ytMatch = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    const videoId = ytMatch[1];
    return {
      platform: 'youtube',
      videoId,
      originalUrl: url,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
      thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      isValid: true,
      canEmbed: true,
    };
  }

  // 2. Vimeo
  // Matches: vimeo.com/ID, player.vimeo.com/video/ID
  const vimeoMatch = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)([0-9]+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    const videoId = vimeoMatch[1];
    return {
      platform: 'vimeo',
      videoId,
      originalUrl: url,
      embedUrl: `https://player.vimeo.com/video/${videoId}?dnt=1&app_id=122963`,
      isValid: true,
      canEmbed: true,
    };
  }

  // 3. Generic video or other permitted embed
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return {
        platform: 'other',
        originalUrl: url,
        embedUrl: url.includes('/embed/') ? url : undefined,
        isValid: true,
        canEmbed: url.includes('/embed/'),
      };
    }
  } catch {
    return {
      platform: 'other',
      originalUrl: url,
      isValid: false,
      canEmbed: false,
      errorMessage: 'Invalid URL format.',
    };
  }

  return {
    platform: 'other',
    originalUrl: url,
    isValid: false,
    canEmbed: false,
    errorMessage: 'Unsupported video platform. Please provide a YouTube or Vimeo link.',
  };
}

/**
 * Workflow B: Cloudflare Stream Status & Configuration
 */
export interface CloudflareStreamConfig {
  isConfigured: boolean;
  accountId?: string;
  instructions: string;
}

export function checkCloudflareStreamConfig(): CloudflareStreamConfig {
  // Check if environment variables are available for server-side upload
  // In frontend build, client never holds Cloudflare Stream secret token
  const hasServerConfig = false; // Until configured via backend env secrets

  return {
    isConfigured: hasServerConfig,
    instructions:
      'Cloudflare Stream provides managed video encoding and adaptive streaming for original short films. To activate direct file uploads, configure CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in your environment secrets. The publishing system will then automatically provision direct-upload URLs.',
  };
}
