import { archiveFormat } from "@/lib/format.mjs";
import type { Metadata } from "next";

export const siteUrl = "https://playarchivemtg.com";
export const siteTitle = "Archive: SHUFFLE. SPLIT. PLAY.";
export const siteDescription =
  `Play your existing Commander deck at ${archiveFormat.startingLife} life. The top ${archiveFormat.librarySize} cards of your shuffled deck form your Library. The rest form your face-down Archive.`;

const shareImage = {
  url: "/brand/share-card.png?v=3ac1c32d",
  width: 1200,
  height: 630,
  alt: `Archive. SHUFFLE. SPLIT. PLAY. A Commander variant for your existing deck. ${archiveFormat.librarySize}-card Library, ${archiveFormat.startingLife} starting life, ${archiveFormat.mulligans} mulligans.`,
};

export function createPageMetadata({
  title,
  description = siteDescription,
  path,
}: {
  title?: string;
  description?: string;
  path: string;
}): Metadata {
  const shareTitle = title ? `${title} | Archive` : siteTitle;

  return {
    title: title ?? siteTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Archive",
      title: shareTitle,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
  };
}
