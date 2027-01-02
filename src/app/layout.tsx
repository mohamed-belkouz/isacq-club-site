import './globals.css';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Fx from '@/components/Fx';
import { SITE_URL, OG_IMAGE } from '@/lib/seo';

const description =
  "Site officiel de l'ISACQ Club, le club scientifique de la filière ISACQ (Ingénierie en Sciences Analytiques et Chimiométrie et Qualimétrie) à la Faculté des Sciences et Techniques de Fès : activités, formations, Journée Scientifique, bureau et actualités. Think. Create. Innovate.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ISACQ Club — Site officiel · FST Fès',
    template: '%s · ISACQ Club — FST Fès',
  },
  description,
  keywords: [
    'ISACQ Club', 'club ISACQ', 'ISACQ Club FST Fès', 'filière ISACQ',
    'filière ISACQ FST Fès', 'FST Fès', 'sciences analytiques',
    'chimiométrie', 'qualimétrie', 'Journée Scientifique ISACQ',
    'club scientifique Fès', 'Université Sidi Mohamed Ben Abdellah',
  ],
  verification: { google: 'fjKMXeGzDvz95MPyG4b_7t3dIPZv3AhfxyPp6PxBMz8' },
  authors: [{ name: 'BELKOUZ Mohamed' }],
  creator: 'BELKOUZ Mohamed',
  alternates: { canonical: '/' },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website', locale: 'fr_FR', siteName: 'ISACQ Club',
    title: 'ISACQ Club — Site officiel · FST Fès',
    description, url: '/',
    images: [{ url: OG_IMAGE, width: 1800, height: 1800, alt: 'Journée Scientifique ISACQ Club — FST Fès' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISACQ Club — Site officiel · FST Fès',
    description, images: [OG_IMAGE],
  },
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/icon.png', type: 'image/png', sizes: '512x512' }],
    apple: '/apple-icon.png',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'ISACQ Club',
      alternateName: ['Club ISACQ', 'ISACQ Club FST Fès'],
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo-isacq.png`,
      image: `${SITE_URL}${OG_IMAGE}`,
      email: 'clubisacq@gmail.com',
      foundingDate: '2023',
      slogan: 'Think. Create. Innovate.',
      description,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Fès',
        addressCountry: 'MA',
        name: 'Faculté des Sciences et Techniques de Fès, Université Sidi Mohamed Ben Abdellah',
      },
      sameAs: [
        'https://www.instagram.com/isacqclub',
        'https://www.tiktok.com/@isacq.club',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'ISACQ Club',
      alternateName: 'ISACQ Club — FST Fès',
      url: SITE_URL,
      inLanguage: 'fr',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{if(localStorage.getItem('isacq-theme')==='dark')document.documentElement.classList.add('dark');else document.documentElement.classList.remove('dark')}catch(e){document.documentElement.classList.remove('dark')}})()" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Fx /><Header />
        <main className="max-w-7xl mx-auto px-5 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
