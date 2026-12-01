import type { Metadata } from 'next';
import { siteUrl } from './site-url';

const ogImage = {
  url: '/hero-workspace.webp',
  width: 1800,
  height: 982,
  alt: 'Web制作の作業環境',
};

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = `${title} | MS WEB`;

  return {
    title,
    description,
    ...(siteUrl && { alternates: { canonical: path } }),
    openGraph: {
      title: fullTitle,
      description,
      siteName: 'MS WEB',
      locale: 'ja_JP',
      type: 'website',
      ...(siteUrl && { url: path, images: [ogImage] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      ...(siteUrl && { images: [ogImage.url] }),
    },
    ...(noIndex ? { robots: { index: false, follow: Boolean(siteUrl) } } : {}),
  };
}
