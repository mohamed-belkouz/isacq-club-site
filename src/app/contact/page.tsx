'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { SOCIALS } from '@/components/Social';

const MAIL_PATH =
  'M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5zm2.3.3L12 11l7.7-5.7H4.3zM20 7.4l-8 5.9-8-5.9V19h16V7.4z';

const CHANNELS = [
  {
    name: 'Email',
    detail: 'clubisacq@gmail.com',
    hint: 'Demandes officielles',
    href: 'mailto:clubisacq@gmail.com',
    path: MAIL_PATH,
    external: false,
  },
  {
    name: 'Instagram',
    detail: '@isacqclub',
    hint: 'Actualités & photos',
    href: SOCIALS[0].href,
    path: SOCIALS[0].path,
    external: true,
  },
  {
    name: 'TikTok',
    detail: '@isacq.club',
    hint: 'Vidéos du club',
    href: SOCIALS[1].href,
    path: SOCIALS[1].path,
    external: true,
  },
  {
    name: 'WhatsApp',
    detail: 'Groupe du club',
    hint: 'Rejoindre la communauté',
    href: SOCIALS[2].href,
    path: SOCIALS[2].path,
    external: true,
  },
];

export default function P() {
  const [msg, setMsg] = useState('');

  async function s(e: any) {
    e.preventDefault();
    const f = new FormData(e.target);
    if (!supabase) {
      setMsg('Mode démo.');
      return;
    }
    const { error } = await supabase.from('messages').insert({
      nom: f.get('nom'),
      email: f.get('email'),
      sujet: f.get('sujet'),
      message: f.get('message'),
    });
    setMsg(
      error
        ? error.message
        : 'Message envoyé ✔ — il est enregistré dans l’espace Admin du club.',
    );
    if (!error) e.target.reset();
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 items-start">
      <div className="card">
        <p className="kicker">Nous écrire</p>
        <h1 className="text-3xl font-bold my-2">Contact &amp; Rejoindre</h1>
        <p className="text-[15px] leading-relaxed opacity-80">
          Une question, une idée d’activité, une envie de rejoindre un pôle ?
          Choisissez votre canal — le bureau vous répond.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
          {CHANNELS.map((c) => (
            <a
              key={c.name}
              href={c.href}
              {...(c.external
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
              aria-label={`${c.name} — ${c.detail}`}
              className="group flex items-center gap-3 rounded-2xl border border-purple-100 bg-purple-50/60 px-4 py-3.5 no-underline transition hover:-translate-y-0.5 hover:border-purple-300 hover:bg-purple-50 hover:shadow-[0_12px_28px_rgba(76,29,149,.10)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-800 text-white transition group-hover:bg-fuchsia-600">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d={c.path} />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block font-bold leading-tight text-purple-950">
                  {c.name}
                </span>
                <span className="block truncate text-sm font-semibold text-purple-800">
                  {c.detail}
                </span>
                <span className="block text-xs opacity-60">{c.hint}</span>
              </span>
              <span className="ml-auto shrink-0 text-purple-400 transition group-hover:translate-x-0.5 group-hover:text-purple-800">
                →
              </span>
            </a>
          ))}
        </div>

        <p className="mt-5 rounded-xl bg-purple-50 px-4 py-3 text-sm leading-relaxed">
          📬 Le formulaire enregistre votre message dans l’espace{' '}
          <strong>Admin</strong> du club, où le bureau le lit.
        </p>

        <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed opacity-80">
          <span aria-hidden="true">📍</span>
          <span>
            ISACQ Club — Faculté des Sciences et Techniques de Fès, Université
            Sidi Mohamed Ben Abdellah.
          </span>
        </p>
      </div>

      <form onSubmit={s} className="card space-y-3">
        <label>
          Nom
          <input name="nom" required />
        </label>
        <label>
          Email
          <input name="email" type="email" required />
        </label>
        <label>
          Sujet
          <input name="sujet" />
        </label>
        <label>
          Message
          <textarea name="message" required />
        </label>
        <button className="btn w-full">Envoyer</button>
        {msg && <p>{msg}</p>}
      </form>
    </div>
  );
}
