import type { Media } from "@/content";

/** Video posters must be 16:9 (see README), so their size is fixed here. */
const POSTER = { width: 1920, height: 1080 };

export type Still = { src: string; alt: string; width: number; height: number };

/** The still that represents a case: the image itself, or the video's poster. */
export function caseStill(media: Media): Still | undefined {
  if (media.type === "image") {
    return { src: media.src, alt: media.alt, width: media.width, height: media.height };
  }
  if (media.type === "video" && media.poster) {
    return { src: media.poster, alt: media.label, ...POSTER };
  }
  return undefined;
}
