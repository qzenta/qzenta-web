import type { Metadata } from "next";

export const SITE_URL = "https://www.qzenta.com";

type PageMeta = {
  title: string;
  description: string;
  /** Path on the site, starting with a slash */
  path: string;
  /** Set on articles only */
  publishedTime?: string;
};

/** Title, description, canonical address and social tags for one page. */
export function pageMeta({ title, description, path, publishedTime }: PageMeta): Metadata {
  const shared = {
    locale: "en_ZA",
    url: path,
    siteName: "Qzenta",
    title,
    description,
    images: ["/opengraph-image.png"],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
