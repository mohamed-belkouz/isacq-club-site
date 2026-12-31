'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { seedEvents } from '@/lib/data';

export default function EventDetail() {
  const { slug } = useParams();
  const [ev, setEv] = useState<any>(seedEvents.find((e) => e.slug === slug));

  useEffect(() => {
    if (supabase)
      supabase.from('events').select('*').eq('slug', slug).maybeSingle().then(({ data }) => {
        if (data) setEv((prev: any) => ({ ...prev, ...data, image_url: data.image_url || prev?.image_url, instagram_url: data.instagram_url || prev?.instagram_url }));
      });
  }, [slug]);

  if (!ev)
    return (
      <div className="card text-center">
        <p className="text-xl font-bold">Événement introuvable.</p>
        <Link className="btn mt-5" href="/activites">← Retour aux activités</Link>
      </div>
    );

  return (
    <div className="space-y-8">
      <p><Link className="font-bold text-purple-800 underline" href="/activites">← Toutes les activités</Link></p>
      <article className="card !p-0 overflow-hidden">
        {ev.image_url && (
          <img src={ev.image_url} alt={ev.title} style={{objectPosition:({ 'formation-python':'50% 32%','alumni-meeting':'50% 28%','visite-cnesten':'50% 68%','job-day-future-leaders':'50% 40%','analyse-sensorielle':'50% 22%','qualite-innovation-2025':'50% 38%','action-sociale-2025':'50% 45%','formation-excel-avance':'60% 30%','journee-isacq':'50% 50%' } as any)[ev.slug]||'50% 50%'}} className="w-full h-[380px] md:h-[520px] object-cover" />
        )}
        <div className="p-6 md:p-10">
          <p className="kicker">{ev.categorie || 'Activité'}</p>
          <h1 className="text-3xl md:text-4xl font-bold my-3">{ev.title}</h1>
          <div className="flex flex-wrap gap-3 my-5">
            {ev.date && <span className="card !py-2 !px-4 font-bold">📅 {ev.date}</span>}
            {ev.lieu && <span className="card !py-2 !px-4 font-bold">📍 {ev.lieu}</span>}
          </div>
          <h2 className="text-xl font-bold text-purple-900 mb-2">Description</h2>
          <p className="text-lg leading-relaxed max-w-4xl">{ev.description}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            {ev.instagram_url && (
              <a className="btn" target="_blank" rel="noreferrer" href={ev.instagram_url}>📸 Voir sur Instagram</a>
            )}
            <a className="btn2" target="_blank" rel="noreferrer" href="https://chat.whatsapp.com/C0DWdga2loGDlAdWoZ1ein">💬 WhatsApp du club</a>
            <Link className="btn2" href="/contact">Nous contacter</Link>
          </div>
        </div>
      </article>
    </div>
  );
}
