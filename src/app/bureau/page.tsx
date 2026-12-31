import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta('Le Bureau', "Le bureau 2026–2027 de l'ISACQ Club à la FST Fès : présidente, vice-présidente et responsables des pôles du club.", '/bureau');
import { Members } from '@/components/Lists';

const presidents = [
  ['01', 'Hamza Slimi', 'Président du club'],
  ['02', 'Hanae Brihmat', 'Présidente du club'],
  ['03', 'Med Sami Benzaimia', 'Président du club'],
  ['04', 'Layla Krouli', 'Présidente du club'],
  ['05', 'Ikram Bellaamane', 'Présidente actuelle · En fonction'],
];

export default function Bureau() {
  return (
    <div>
      <p className="kicker">👥 Bureau 2026–2027</p>
      <h1 className="h2 my-3">L’équipe qui conduit le club cette année</h1>
      <p className="mb-8 max-w-3xl">
        Sept membres, cinq pôles, une présidence. Élue pour l’année universitaire 2026–2027, elle anime les
        cinq pôles du club et prépare la quatrième édition de la Journée Scientifique.
      </p>
      <Members />
      <h2 className="text-2xl font-bold mt-12 mb-5">La lignée — les président·e·s du club</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {presidents.map((p) => (
          <div key={p[0]} className="card text-center">
            <b className="text-3xl text-fuchsia-600">{p[0]}</b>
            <p className="font-bold mt-2">{p[1]}</p>
            <p className="text-sm opacity-70">{p[2]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
