import type { Metadata } from 'next';
import { seedEvents } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ev = seedEvents.find((e) => e.slug === slug);
  if (!ev) return pageMeta('Activité du club', "Activité de l'ISACQ Club à la FST Fès.", `/activites/${slug}`);
  const cleanTitle = ev.title.replace(/^[^A-Za-zÀ-ÿ0-9]+/, '').trim();
  return pageMeta(cleanTitle, `${ev.description} — Activité de l'ISACQ Club, ${ev.lieu}.`, `/activites/${slug}`, ev.image_url || undefined);
}
export default function L({ children }: { children: React.ReactNode }) { return children; }
