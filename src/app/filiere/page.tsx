import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta('La Filière ISACQ', 'La filière ISACQ à la FST Fès — Ingénierie en Sciences Analytiques et Chimiométrie et Qualimétrie : analyser, traiter les données, garantir la qualité. Cycle, programme et débouchés.', '/filiere');
import Link from 'next/link';

const objectifs = [
  ['analyser', '🧪', 'Analyser', 'Identifier et quantifier les substances avec les techniques instrumentales de référence — chromatographie, spectroscopie, méthodes électrochimiques.'],
  ['donnees', '📊', 'Traiter les données', 'Exploiter les mesures avec la chimiométrie : statistiques, plans d’expériences, traitement du signal, Machine Learning et Deep Learning.'],
  ['qualite', '🎯', 'Garantir la qualité', 'Mettre en place le contrôle et l’assurance qualité : normes, validation de méthodes, métrologie et QHSE.'],
];

export default function Filiere() {
  return (
    <div className="space-y-14">
      <section>
        <p className="kicker">🎓 La filière</p>
        <h1 className="h2 my-3">La Filière ISACQ</h1>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p>Ingénierie en Sciences Analytiques et Chimiométrie et Qualimétrie : ce que l’on étudie dans ce cycle d’ingénieur, à quoi il prépare, et pourquoi il passionne.</p>
            <h2 className="font-bold text-xl mt-5">Former les ingénieurs de la mesure et de la donnée</h2>
            <p className="mt-2">
              La filière ISACQ forme des ingénieurs capables de mesurer, analyser et garantir la qualité. Le
              cycle ingénieur dure trois années (six semestres) : cinq semestres d’enseignements — sept modules
              de 48 h par semestre, 35 modules — puis un semestre entier consacré au Projet de Fin d’Études. Il
              débouche sur le Diplôme d’Ingénieur d’État, au sein du Département de Chimie de la FST de Fès.
              Coordonnateur de la filière : <b>Taoufiq Saffaj</b>.
            </p>
          </div>
          <img src="/images/fond-filiere.jpg" alt="La filière ISACQ" className="rounded-3xl w-full h-80 object-cover shadow-xl" />
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {[['3 ans', 'Cycle ingénieur'], ['6', 'Semestres'], ['35 + PFE', 'Modules du cycle'], ['48 h', 'Par module']].map((s) => (
          <div key={s[1]} className="card"><b className="text-3xl text-purple-800 block">{s[0]}</b><span className="text-sm">{s[1]}</span></div>
        ))}
      </section>

      <section>
        <p className="kicker">Objectifs de la formation</p>
        <h2 className="h2 my-3">Ce que le cycle vous apprend à faire</h2>
        <div className="grid md:grid-cols-3 gap-5 mt-6">
          {objectifs.map((x) => (
            <div key={x[0]} id={x[0]} className="card scroll-mt-28"><div className="text-4xl">{x[1]}</div><h3 className="font-bold text-xl my-2">{x[2]}</h3><p>{x[3]}</p></div>
          ))}
        </div>
        <p className="mt-8 flex gap-3 flex-wrap">
          <Link className="btn" href="/club">Le club de la filière</Link>
          <Link className="btn2" href="/activites">Voir les activités</Link>
        </p>
      </section>
    </div>
  );
}
