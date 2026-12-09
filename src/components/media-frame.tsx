import Image from "next/image";
import type { CSSProperties } from "react";
import type { Media } from "@/content";
import { cx } from "@/lib/cx";

type Props = {
  media: Media;
  /** Passed to next/image so the browser picks the right file size. */
  sizes: string;
  className?: string;
  /** "cover" fills the frame and may crop; "contain" always shows the whole image. */
  fit?: "cover" | "contain";
  /** Sizes the frame to the image's own aspect ratio, so nothing is cropped. */
  natural?: boolean;
};

export function MediaFrame({ media, sizes, className, fit = "cover", natural = false }: Props) {
  if (media.type === "image") {
    return (
      <div
        className={cx("relative overflow-hidden bg-sunken", natural && "aspect-(--media-ratio)", className)}
        style={natural ? ({ "--media-ratio": `${media.width} / ${media.height}` } as CSSProperties) : undefined}
      >
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          quality={90}
          className={fit === "contain" ? "object-contain p-[clamp(0.75rem,2vw,1.5rem)]" : "object-cover"}
        />
      </div>
    );
  }

  if (media.type === "video") {
    // In a card the poster stands in for the video, shown whole, like an image.
    if (fit === "contain" && media.poster) {
      return (
        <div className={cx("relative overflow-hidden bg-sunken", natural && "aspect-video", className)}>
          <Image
            src={media.poster}
            alt={media.label}
            fill
            sizes={sizes}
            quality={90}
            className="object-contain p-[clamp(0.75rem,2vw,1.5rem)]"
          />
        </div>
      );
    }

    return (
      <div className={cx("relative overflow-hidden bg-sunken", natural && "aspect-video", className)}>
        <video
          src={media.src}
          poster={media.poster}
          aria-label={media.label}
          controls
          muted
          playsInline
          preload="none"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cx(
        "flex items-center justify-center bg-stripes p-8",
        natural && "aspect-video",
        className,
      )}
    >
      <p className="max-w-[24em] text-center font-mono text-[13px] leading-relaxed text-faint">
        {media.label}
      </p>
    </div>
  );
}
