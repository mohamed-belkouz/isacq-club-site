import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta('Activités & Événements', "Les activités de l'ISACQ Club à la FST Fès : Job Day, Formation Python, Analyse Sensorielle, Alumni Meeting, visite du CNESTEN, formations et Journée Scientifique.", '/activites');
import { Events } from '@/components/Lists';

const formats = [
  ['🎤', 'Conférences', 'Des intervenants — enseignants, chercheurs, professionnels — viennent partager un sujet, un parcours, une expertise.'],
  ['📚', 'Formations', 'Des sessions ciblées, théoriques et pratiques, pour monter en compétence sur les outils et les méthodes de la filière.'],
  ['🏭', 'Visites industrielles', 'Des sorties académiques en entreprise et en laboratoire, au plus près des procédés et des métiers.'],
  ['🤝', 'Rencontres alumni', 'Les anciens reviennent raconter l’après-filière : stages, emplois, conseils et retours d’expérience.'],
  ['🎉', 'Journées d’intégration', 'Le rendez-vous de la rentrée pour accueillir les nouveaux et créer l’esprit de promotion.'],
  ['💡', 'Projets collaboratifs', 'Des initiatives portées par les membres eux-mêmes, en équipe, du premier brouillon à la réalisation.'],
];

export default function Activites() {
  return (
    <div>
      <p className="kicker">🎉 La vie du club</p>
      <h1 className="h2 my-3">Événements &amp; Activités</h1>
      <p className="mb-8 max-w-3xl">
        Formations, rencontres, visites et journées d’intégration : le calendrier des activités qui rythment
        l’année de l’ISACQ Club.
      </p>
      <Events />

      <div className="grid md:grid-cols-3 gap-5 mt-10">
        <div className="card"><img src="/images/vignette-alumni-meeting.jpg" className="rounded-xl h-36 w-full object-cover mb-3" alt="Alumni Meeting ISACQ Club" /><b>11 octobre 2026</b><h2 className="font-bold">🤝 Alumni Meeting</h2><p>Retrouvailles avec les anciens du club — Hamza Slimi, Hanae Brihmat, Med Sami Benzaimia et Yassine Ait Tasskourt.</p></div>
        <div className="card"><img src="/images/vignette-journee-integration.jpg" className="rounded-xl h-36 w-full object-cover mb-3" alt="Journée d’Intégration ISACQ Club" /><b>3 octobre 2026</b><h2 className="font-bold">🎉 Journée d’Intégration</h2><p>Jeux, challenges et moments de partage : la journée qui accueille les nouveaux étudiants.</p></div>
        <div className="card"><img src="/images/vignette-visites-industrielles.jpg" className="rounded-xl h-36 w-full object-cover mb-3" alt="Visites industrielles ISACQ Club" /><b>Visites académiques</b><h2 className="font-bold">🏭 Visites industrielles</h2><p>Des sorties au cœur des entreprises et des laboratoires — notamment Pharma 5 et Firmatech.</p></div>
      </div>

      <h2 className="text-2xl font-bold mt-12 mb-5">Six manières de faire vivre le club</h2>
      <div className="grid md:grid-cols-3 gap-5">
        {formats.map((f) => (
          <div key={f[1]} className="card"><div className="text-3xl">{f[0]}</div><h3 className="font-bold text-lg my-1">{f[1]}</h3><p className="text-sm">{f[2]}</p></div>
        ))}
      </div>
      <p className="mt-6">
        📅 Le programme des prochaines activités est annoncé sur notre page Instagram{' '}
        <a className="underline font-bold text-purple-800" href="https://www.instagram.com/isacqclub" target="_blank" rel="noreferrer">@isacqclub</a>.
      </p>
    </div>
  );
}
