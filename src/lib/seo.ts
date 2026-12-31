import type { Metadata } from 'next';

export const SITE_URL = 'https://isacq-club-site.vercel.app';
export const SITE_NAME = 'ISACQ Club';
export const OG_IMAGE = '/images/hero-club-original.jpg';

export function pageMeta(title: string, description: string, path: string, image: string = OG_IMAGE): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      siteName: SITE_NAME,
      title: `${title} · ISACQ Club — FST Fès`,
      description,
      url: path,
      images: [{ url: image, alt: 'ISACQ Club — FST Fès' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} · ISACQ Club — FST Fès`,
      description,
      images: [image],
    },
  };
}
