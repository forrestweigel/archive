import { archiveFormat } from "@/lib/format.mjs";
import type { Metadata } from "next";

export const siteUrl = "https://playarchivemtg.com";
export const siteTitle = "Archive: SHUFFLE. SPLIT. PLAY.";
export const siteDescription =
  `Bring a Commander deck with Sol Ring. Start at ${archiveFormat.startingLife} life with Sol Ring in play and a ${archiveFormat.librarySize}-card Library. Use Exchange from your first turn to adjust your hand.`;

const shareImage = {
  url: "/brand/share-card.png?v=6d61f972",
  width: 1200,
  height: 630,
  alt: `Archive. SHUFFLE. SPLIT. PLAY. A Commander variant. Sol Ring is required and starts in play. ${archiveFormat.librarySize}-card Library, ${archiveFormat.startingLife} starting life, ${archiveFormat.freeMultiplayerMulligans} free mulligan in multiplayer.`,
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
