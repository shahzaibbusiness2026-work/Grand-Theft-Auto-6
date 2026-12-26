/**
 * Our own YouTube walkthroughs, by guide slug. The video shows at the top of
 * the guide and gets VideoObject schema. Copy the date and length from YouTube;
 * never estimate them.
 *
 * "gta-6-prologue-walkthrough": {
 *   videoId: "…", title: "…", description: "…",
 *   uploadDate: "2026-12-27T15:00:00+05:00", duration: "PT12M30S",
 * },
 */
export type GuideVideo = {
  videoId: string;
  title: string;
  description: string;
  uploadDate: string;
  duration: string;
};

export const GUIDE_VIDEOS: Record<string, GuideVideo> = {};

export function guideVideo(slug: string): GuideVideo | undefined {
  return Object.hasOwn(GUIDE_VIDEOS, slug) ? GUIDE_VIDEOS[slug] : undefined;
}

export function videoSchema(video: GuideVideo) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`,
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: `https://www.youtube.com/embed/${video.videoId}`,
  };
}
