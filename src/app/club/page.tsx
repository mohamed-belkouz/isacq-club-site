import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta('Le Club', "Découvrez l'ISACQ Club de la FST Fès : qui sommes-nous, mot de la Présidente, histoire depuis 2023, domaines scientifiques, Journée Scientifique et partenaires.", '/club');
import Link from 'next/link';

const domaines = [
  ['🧪', 'Sciences analytiques', 'Techniques instrumentales, analyses chimiques et caractérisation — le cœur de la filière ISACQ.'],
  ['📊', 'Chimiométrie & intelligence artificielle', 'Statistiques, traitement des données et machine learning appliqués aux données analytiques.'],
  ['🎯', 'Qualimétrie', 'Contrôle qualité, assurance qualité et optimisation des procédés.'],
  ['💡', 'Innovation & technologie', 'Nouvelles applications scientifiques et solutions interdisciplinaires.'],
  ['🌱', 'Développement personnel', 'Formations, communication, leadership et entrepreneuriat.'],
  ['💜', 'L’esprit du club', '« One idea. One team. One future. » — une idée qui naît, une équipe qui la porte, un avenir qui se construit, à Fès, pour la filière ISACQ.'],
];

export default function Club() {
  return (
    <div className="space-y-16">
      <section>
        <p className="kicker">🏛️ Le Club</p>
        <h1 className="h2 my-3">Un espace d’échange, d’apprentissage et d’innovation</h1>
        <p className="text-lg max-w-4xl">
          ISACQ Club est un club scientifique et culturel affilié à la Faculté des Sciences et Techniques de
          Fès, porté par les étudiants de la filière ISACQ. Il rapproche les connaissances théoriques des
          applications pratiques et des réalités du monde professionnel.
        </p>
      </section>

      <section className="grid md:grid-cols-[1fr_2fr] gap-8 items-center card !p-8">
        <img src="/images/ikram-bellaamane-mot-presidente.jpg" alt="Ikram Bellaamane, Présidente" className="rounded-3xl w-full h-80 object-cover object-top" />
        <div>
          <p className="kicker">Mot de la Présidente</p>
          <h2 className="h2 my-3">La parole à notre Présidente</h2>
          <blockquote className="text-lg italic space-y-3">
            <p>« ISACQ, c’est avant tout une communauté unie par le partage, l’innovation et l’ambition. Un espace où les idées prennent vie, les talents s’expriment et chaque initiative nous pousse à aller plus loin. »</p>
            <p>« En tant que Présidente, je suis fière de contribuer à cette aventure collective. »</p>
            <p>« Que cet espace soit le reflet de notre dynamisme, de nos idées et de notre volonté de construire, d’apprendre et de réussir ensemble. »</p>
          </blockquote>
          <p className="mt-4"><b>Ikram Bellaamane</b> — Présidente du Club ISACQ · 2026–2027</p>
        </div>
      </section>

      <section>
        <p className="kicker">Nos domaines</p>
        <h2 className="h2 my-3">Cinq domaines, une même exigence scientifique</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {domaines.map((d) => (
            <div key={d[1]} className="card"><div className="text-4xl">{d[0]}</div><h3 className="font-bold text-xl my-2 text-purple-900">{d[1]}</h3><p>{d[2]}</p></div>
          ))}
        </div>
      </section>

      <section>
        <p className="kicker">Présentation officielle</p>
        <h2 className="h2 my-3">ISACQ Club</h2>
        <p className="max-w-4xl">
          Présentation officielle de l’ISACQ Club : son identité, sa mission, sa vision et son histoire. ISACQ
          CLUB est un club scientifique et culturel affilié à la Faculté des Sciences et Techniques de Fès
          (FST Fès), porté par les étudiants de la filière Ingénierie en Sciences Analytiques et Chimiométrie
          et Qualimétrie (ISACQ). Notre club constitue un espace d’échange, d’apprentissage et d’innovation,
          visant à rapprocher les connaissances théoriques des applications pratiques et des réalités du monde
          professionnel. À travers une diversité d’activités scientifiques, culturelles et professionnelles,
          nous encourageons la curiosité intellectuelle, l’esprit d’initiative, la créativité et le travail
          collaboratif.
        </p>
        <div className="grid md:grid-cols-2 gap-5 mt-6">
          <div className="card"><h3 className="font-bold text-xl text-purple-900">Notre mission</h3><p className="mt-2">Promouvoir la culture scientifique et contribuer au développement des compétences techniques, humaines et professionnelles des étudiants, tout en valorisant les sciences analytiques, la chimiométrie et la qualimétrie.</p></div>
          <div className="card"><h3 className="font-bold text-xl text-purple-900">Notre vision</h3><p className="mt-2">Devenir une plateforme estudiantine de référence en matière de sciences, d’innovation et de partage des connaissances, en créant des passerelles entre l’université, la recherche scientifique et le secteur industriel.</p></div>
        </div>
        <p className="mt-5"><b>Nos formats d’activités :</b> Conférences &amp; journées scientifiques · Formations &amp; ateliers pratiques · Visites industrielles · Rencontres avec des professionnels · Journées d’intégration · Projets collaboratifs</p>

        <h3 className="text-2xl font-bold mt-10 mb-5">Notre histoire — le club, année après année</h3>
        <div className="timeline">
          <div><b className="text-fuchsia-700">2023 · Naissance</b><h4 className="font-bold text-lg">Création du club — EST. 2023</h4><p>Des étudiants de la filière ISACQ fondent le club pour créer un espace scientifique et culturel propre à leur filière. En décembre, la première édition de la Journée Scientifique réunit déjà la communauté à l’Amphithéâtre F.</p></div>
          <div><b className="text-fuchsia-700">2025 · Confirmation</b><h4 className="font-bold text-lg">Deuxième Journée Scientifique</h4><p>Le 12 avril 2025, la deuxième édition investit l’Amphithéâtre B. Le club multiplie formations, visites et collaborations avec les autres clubs de la faculté.</p></div>
          <div><b className="text-fuchsia-700">2025 · Rayonnement</b><h4 className="font-bold text-lg">🏆 SPARKs : un président du club primé au Maroc et dans le monde arabe</h4><p>Med Sami Benzaimia, président du club, porte avec son équipe la junior entreprise SPARKs — née d’une idée de projet de chimiométrie — au sommet du Company Program d’INJAZ Al-Maghrib : Best Junior Company à Fès, Prix Al Mada de la meilleure junior entreprise du Maroc, et Prix I-TECH d’inwi. L’aventure se poursuit en Égypte, où SPARKs est finaliste de l’INJAZ Al-Arab YEC et remporte le Starbucks Sustainability in Action Award.</p></div>
          <div><b className="text-fuchsia-700">2026 · Expansion</b><h4 className="font-bold text-lg">Troisième édition &amp; nouvelle équipe</h4><p>Le 18 avril 2026, la troisième Journée Scientifique — autour de la chimiométrie et de l’intelligence artificielle — se tient à l’Amphithéâtre A. À la rentrée, un nouveau bureau prend le relais, accueille les nouveaux étudiants lors de la Journée d’Intégration du 3 octobre et retrouve les anciens au Alumni Meeting du 11 octobre.</p></div>
        </div>
      </section>

      <section>
        <p className="kicker">L’esprit du club</p>
        <h2 className="h2 my-3">Ce qui nous fait vibrer</h2>
        <p className="max-w-4xl">
          ISACQ Club est né d’une conviction simple : on n’apprend jamais mieux la science qu’en la vivant.
          Derrière chaque analyse, il y a une question ; derrière chaque donnée, une décision ; derrière
          chaque projet, une équipe. Le club est l’endroit où les étudiants de la filière transforment leurs
          cours en expériences, leurs idées en projets, et leurs rencontres en amitiés durables.
        </p>
        <div className="grid md:grid-cols-3 gap-5 mt-6">
          {[['🧠', 'Think', 'Penser d’abord : comprendre le problème, interroger les données, chercher le sens avant la réponse.'], ['🛠️', 'Create', 'Créer ensuite : des événements, des projets, des supports — et des souvenirs qui comptent autant que les compétences.'], ['🚀', 'Innovate', 'Innover toujours : de la chimiométrie à l’intelligence artificielle, la filière avance — et le club avance avec elle.']].map((x) => (
            <div key={x[1]} className="card text-center"><div className="text-4xl">{x[0]}</div><h3 className="font-bold text-2xl my-2">{x[1]}</h3><p>{x[2]}</p></div>
          ))}
        </div>
        <p className="text-center italic mt-5">« One idea. One team. One future. » — Devise historique du club : « Ici l’élite · هنا النخبة »</p>
      </section>

      <section>
        <p className="kicker">Événement phare</p>
        <h2 className="h2 my-3">Journée Scientifique</h2>
        <p className="max-w-4xl">
          Le grand rendez-vous annuel de l’ISACQ Club : une journée de conférences et d’échanges autour des
          sciences analytiques, déjà déclinée en trois éditions. Elle réunit, le temps d’une journée, la
          communauté de la filière autour de conférences, de présentations et d’échanges avec des enseignants,
          des chercheurs et des professionnels.
        </p>
        <div className="grid md:grid-cols-3 gap-5 mt-6">
          <div className="card"><img src="/images/vignette-journee-scientifique.jpg" className="rounded-xl h-40 w-full object-cover mb-3" alt="Journée Scientifique ISACQ Club, édition 1" /><b className="text-fuchsia-700">Édition 1 · 9 décembre 2023</b><h3 className="font-bold text-lg">La première</h3><p>Amphithéâtre F, FST Fès. Quelques mois après la création du club, la première Journée Scientifique pose les fondations.</p></div>
          <div className="card"><img src="/images/photo-js-table-ronde-2025.jpg" className="rounded-xl h-40 w-full object-cover mb-3" alt="Journée Scientifique ISACQ Club, édition 2" /><b className="text-fuchsia-700">Édition 2 · 12 avril 2025</b><h3 className="font-bold text-lg">La confirmation</h3><p>Amphithéâtre B, FST Fès. La deuxième édition confirme le rendez-vous et élargit le public.</p></div>
          <div className="card"><img src="/images/photo-js3-2026.jpg" className="rounded-xl h-40 w-full object-cover mb-3" alt="Journée Scientifique ISACQ Club, édition 3" /><b className="text-fuchsia-700">Édition 3 · 18 avril 2026</b><h3 className="font-bold text-lg">Chimiométrie &amp; Intelligence Artificielle</h3><p>Amphithéâtre A, FST Fès. La troisième édition — le « Science Day » du club. La quatrième édition se prépare avec le bureau 2026–2027.</p></div>
        </div>
      </section>

      <section id="partenaires">
        <p className="kicker">Partenaires</p>
        <h2 className="h2 my-3">Partenaires</h2>
        <p className="mb-6">Le club avance en réseau : collaborations avec les clubs et associations de la faculté, et partenariats avec les entreprises et institutions qui croient en la filière.</p>
        <div className="grid md:grid-cols-4 gap-5">
          {[['Club IAA', 'Le club de la filière Industries Agro-Alimentaires de la FST de Fès, partenaire d’activités communes entre filières voisines.'], ['SICOM', 'Association étudiante avec laquelle le club a partagé des rendez-vous et des initiatives communes.'], ['Club SPACE', 'Club étudiant de la faculté, compagnon de route des événements inter-clubs.'], ['ACM-W', 'Chapitre étudiant dédié à l’informatique et aux femmes dans les sciences, croisé lors d’initiatives communes.']].map((p) => (
            <div key={p[0]} className="card"><h3 className="font-bold text-lg">{p[0]}</h3><p className="text-sm mt-2">{p[1]}</p></div>
          ))}
        </div>
        <div className="card mt-6">
          <h3 className="font-bold text-xl">Devenir partenaire du club</h3>
          <p className="mt-2">🤝 Soutenir l’ISACQ Club, c’est s’associer à la formation des futurs ingénieurs analystes du Maroc : visibilité lors de la Journée Scientifique et des activités du club, rencontre directe avec les étudiants de la filière, et présence sur les supports officiels du club. Le dossier de partenariat officiel est en cours de finalisation par le pôle Sponsoring &amp; Trésorerie.</p>
          <p className="mt-3 font-bold"><a className="text-purple-800 underline" href="mailto:clubisacq@gmail.com">clubisacq@gmail.com</a></p>
        </div>
        <p className="mt-8 flex gap-3 flex-wrap">
          <Link className="btn" href="/bureau">Découvrir le bureau</Link>
          <Link className="btn2" href="/cellules">Les pôles du club</Link>
        </p>
      </section>
    </div>
  );
}
