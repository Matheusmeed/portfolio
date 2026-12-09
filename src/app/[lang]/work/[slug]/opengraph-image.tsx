import { caseSlugs, dictionaries, type Media } from "@/content";
import { defaultLocale, isLocale, locales } from "@/lib/i18n";
import { ogSize, renderOgImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = "Case study by Matheus Medeiros";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.flatMap((lang) => caseSlugs.map((slug) => ({ lang, slug })));
}

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const { cases } = dictionaries[isLocale(lang) ? lang : defaultLocale];
  const item = cases.find((entry) => entry.slug === slug) ?? cases[0];

  return renderOgImage({
    eyebrow: `Case ${item.number} · ${item.client}`,
    title: item.title,
    footer: `${site.name} · ${site.jobTitle}`,
    image: ogScreenshot(item.media),
  });
}

/** The case's own screenshot: the image itself, or the video's poster. */
function ogScreenshot(media: Media) {
  if (media.type === "image") return { src: media.src, width: media.width, height: media.height };
  if (media.type === "video" && media.poster) return { src: media.poster, width: 16, height: 9 };
  return undefined;
}
