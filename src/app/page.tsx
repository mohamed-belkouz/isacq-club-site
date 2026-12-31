import { pageMeta } from '@/lib/seo';
const _m = pageMeta('Site officiel', "Site officiel de l'ISACQ Club, le club scientifique de la filière ISACQ à la Faculté des Sciences et Techniques de Fès : activités, formations, Journée Scientifique, bureau et actualités. Think. Create. Innovate.", '/');
export const metadata = { ..._m, title: { absolute: 'ISACQ Club — Site officiel · FST Fès' } };
import Link from 'next/link';
import { Events } from '@/components/Lists';

const explore = [
  ['🏛️', 'Le Club', 'Qui sommes-nous, le mot de la Présidente, notre histoire et nos partenaires.', '/club'],
  ['🎓', 'La Filière ISACQ', 'Le cycle d’ingénieur : analyser, traiter les données, garantir la qualité.', '/filiere'],
  ['🎉', 'Activités', 'Événements, formations, visites et journées qui rythment l’année du club.', '/activites'],
  ['📰', 'Actualités', 'Les dernières nouvelles, annonces et retours en images du club.', '/actualites'],
  ['👥', 'Le Bureau', 'L’équipe 2026–2027 qui conduit le club, et la lignée des président·e·s.', '/bureau'],
  ['🧩', 'Les Pôles', 'Cinq pôles complémentaires, ouverts aux étudiants qui veulent s’investir.', '/cellules'],
  ['📸', 'Galerie', 'Le club en vrai, à la FST Fès : les moments capturés de nos activités.', '/galerie'],
  ['💬', 'Contact', 'Une question, une idée, une envie de rejoindre un pôle ? Écrivez-nous.', '/contact'],
];

export default function Home() {
  return (
    <div className="space-y-14">
      <section className="hero">
        <div className="grid lg:grid-cols-2">
          <div className="p-8 md:p-14 flex flex-col justify-center">
            <p className="kicker">Club officiel · FST Fès · Créé en 2023</p>
            <h1 className="text-4xl md:text-6xl font-bold my-5 leading-[1.05]">Le club scientifique de la filière ISACQ</h1>
            <p className="text-2xl italic text-[#5b21b6] font-serif">« Think. Create. Innovate. »</p>
            <p className="text-lg mt-4">
              ISACQ Club réunit les étudiants en Ingénierie en Sciences Analytiques et Chimiométrie et
              Qualimétrie autour d’une même idée : apprendre en créant, et créer en équipe. One idea. One
              team. One future.
            </p>
            <ul className="checklist mt-6">
              <li>5 pôles actifs, ouverts aux étudiants</li>
              <li>3 éditions de la Journée Scientifique</li>
              <li>900+ abonnés sur Instagram</li>
            </ul>
            <div className="flex gap-3 mt-8 flex-wrap">
              <Link className="btn" href="/activites">Découvrir les activités</Link>
              <Link className="btn2" href="/club">Découvrir le club</Link>
            </div>
          </div>
          <div className="relative">
            <img src="/images/hero-club-original.jpg" alt="Journée Scientifique ISACQ Club — Amphithéâtre A, FST Fès" width={1800} height={1800} className="hero-img" />
            <img src="/images/logo-isacq.png" alt="Logo officiel ISACQ Club" className="absolute bottom-5 right-5 w-24 h-24 rounded-full bg-white object-cover ring-4 ring-white shadow-xl" />
          </div>
        </div>
      </section>

      <div className="marquee"><span>{'🧪 Sciences analytiques · 📊 Chimiométrie · 🎯 Qualimétrie · 💡 Innovation · 🤝 Esprit d’équipe · 🔬 Journée Scientifique · 🎓 FST Fès · '.repeat(4)}</span></div>

      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
        {([[2023, '', 'Année de création'], [5, '', 'Pôles du club'], [7, '', 'Membres du bureau'], [3, '', 'Éditions de la Journée Scientifique'], [35, ' + PFE', 'Modules du cycle ISACQ'], [900, '+', 'Abonnés sur Instagram']] as [number, string, string][]).map((s) => (
          <div key={s[2]} className="card"><b className="text-4xl text-purple-800 block" data-count={s[0]} data-suffix={s[1]}>{s[0]}{s[1]}</b><span className="text-sm">{s[2]}</span></div>
        ))}
      </section>

      <section>
        <p className="kicker">Explorer le site</p>
        <h2 className="h2 my-3">Chaque sujet a sa page</h2>
        <p className="mb-6 max-w-3xl">Le club, la filière, les activités, le bureau, les pôles et la galerie : choisissez une page pour découvrir le détail.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {explore.map((x) => (
            <Link key={x[3]} href={x[3]} className="card block no-underline text-inherit hover:-translate-y-1 transition-transform">
              <div className="text-4xl">{x[0]}</div>
              <h3 className="font-bold text-xl my-2 text-purple-900">{x[1]}</h3>
              <p className="text-sm">{x[2]}</p>
              <p className="mt-3 font-bold text-[#c026d3]">Ouvrir la page →</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <p className="kicker">À la une</p>
        <h2 className="h2 my-3">Les dernières activités</h2>
        <Events limit={3} />
        <p className="mt-6"><Link className="btn" href="/activites">Toutes les activités</Link></p>
      </section>

      <section className="cta-dark">
        <p className="kicker">Rejoindre</p>
        <h2>Une idée, une équipe, un avenir</h2>
        <p className="max-w-2xl mx-auto">Étudiant·e à la FST de Fès ? Rejoignez un pôle, proposez un projet, ou participez simplement à la prochaine activité du club.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <a href="https://chat.whatsapp.com/C0DWdga2loGDlAdWoZ1ein" target="_blank" rel="noreferrer" className="btn-wa">💬 Rejoindre sur WhatsApp</a>
          <Link href="/contact" className="btn-light">Nous contacter</Link>
        </div>
      </section>
    </div>
  );
}
