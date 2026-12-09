import Image from "next/image";
import Link from "next/link";
import type { CaseStudy, Media } from "@/content";
import { caseStill } from "@/lib/media";
import { ArrowRight } from "../icons";
import { MediaFrame } from "../media-frame";

/** One column below 60rem; side by side above, where the media stretches to the text's height. */
const MEDIA_FRAME = "@min-[60rem]:aspect-auto @min-[60rem]:min-h-[clamp(15rem,26vw,23.75rem)]";

type Props = {
  item: CaseStudy;
  href: string;
  cta: string;
};

export function CaseCard({ item, href, cta }: Props) {
  return (
    <article className="@container grid grid-fit-480 overflow-hidden rounded-[20px] border border-edge bg-surface">
      <CardMedia media={item.media} />
      <div className="flex flex-col gap-5.5 p-[clamp(1.5rem,2.8vw,2.5rem)]">
        <p className="eyebrow tracking-[0.06em]">
          Case {item.number} · {item.client}
        </p>
        <h3 className="text-h3 font-semibold text-balance">{item.title}</h3>
        <p className="text-muted text-pretty">{item.summary}</p>
        <dl className="grid grid-fit-130 gap-5 border-y border-edge py-5">
          {item.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-[13px] text-muted">{stat.label}</dt>
              <dd className="font-mono text-stat">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-edge-strong px-3 py-1.5 text-[13px] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          {cta}
          <span className="sr-only">: {item.title}</span>
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}

/**
 * The case screenshot as an app window: framed, anchored to the top left and
 * bleeding off the right and bottom edges, so the column has no empty bands.
 * Assumes a landscape screenshot.
 */
function CardMedia({ media }: { media: Media }) {
  const still = caseStill(media);
  if (!still) return <MediaFrame media={media} sizes="100vw" natural className={MEDIA_FRAME} />;

  return (
    <div
      className={`relative aspect-16/10 overflow-hidden bg-stage [--inset:clamp(1.25rem,4cqi,2.75rem)] ${MEDIA_FRAME}`}
    >
      <Image
        src={still.src}
        alt={still.alt}
        width={still.width}
        height={still.height}
        // Side by side, the window is as tall as the card, so it renders wider than its column.
        sizes="(min-width: 1000px) 1100px, 100vw"
        quality={90}
        className="absolute top-(--inset) left-(--inset) h-full w-auto max-w-none rounded-xl border border-control shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]"
      />
    </div>
  );
}
