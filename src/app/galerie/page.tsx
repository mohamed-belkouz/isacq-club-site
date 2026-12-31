import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta('Galerie', "Galerie photos de l'ISACQ Club à la FST Fès : Journée Scientifique, formations, visites industrielles et actions sociales.", '/galerie');
const photos: [string, string][] = [
  ['/images/photo-js3-2026.jpg', 'Journée Scientifique 2026'],
  ['/images/photo-js-table-ronde-2025.jpg', 'Table ronde 2025'],
  ['/images/photo-visite-pharma5-2024.jpg', 'Visite Pharma 5'],
  ['/images/photo-action-sociale-retraite-2025.jpg', 'Action sociale 2025'],
  ['/images/fond-club.jpg', 'Le club'],
  ['/images/fond-galerie-instruments.jpg', 'Instruments de laboratoire'],
  ['/images/vignette-formation-excel.jpg', 'Formation Excel'],
  ['/images/vignette-journee-integration.jpg', 'Journée d’intégration'],
  ['/images/insta-jobday.jpg', 'Job Day — Future Leaders Program'],
  ['/images/insta-analyse-sensorielle.jpg', 'Journée Analyse Sensorielle'],
  ['/images/insta-formation-python.jpg', 'Formation Python'],
  ['/images/insta-alumni-meeting.jpg', 'ISACQ Alumni Meeting'],
];

export default function Galerie() {
  return (
    <div>
      <p className="kicker">📸 Galerie</p>
      <h1 className="h2 my-3">Le club en vrai, à la FST Fès</h1>
      <p className="mb-6">
        Des moments capturés lors de nos activités — photos :{' '}
        <a className="underline font-bold text-purple-800" href="https://www.instagram.com/isacqclub" target="_blank" rel="noreferrer">@isacqclub</a>{' '}
        sur Instagram.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 gal">
        {photos.map((p) => (
          <figure key={p[0]} className="m-0">
            <img src={p[0]} alt={p[1]} loading="lazy" />
            <figcaption className="text-sm mt-2 font-semibold">{p[1]}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
