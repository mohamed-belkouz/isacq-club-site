import Link from 'next/link';import {cellules} from '@/lib/data';import {Events,News} from '@/components/Lists';
export default function Home(){return <div>
<section className="bg-gradient-to-br from-[#2e1065] to-[#7c3aed] text-white rounded-3xl p-8 md:p-14">
<p className="font-bold tracking-widest">CLUB DU CYCLE D’INGÉNIEUR ISACQ · FST FÈS</p>
<h1 className="text-4xl md:text-6xl font-bold my-4">De la chimie à l’intelligence des données, nous donnons du sens à la science !</h1>
<p className="text-lg max-w-3xl">Bienvenue à ISACQ Club — le club des élèves ingénieurs en Ingénierie en Sciences Analytiques et Chimiométrie et Qualimétrie, à la Faculté des Sciences et Techniques de Fès.</p>
<div className="flex gap-3 mt-6 flex-wrap"><Link className="btn bg-white !text-purple-900" href="/activites">Je veux m’inscrire</Link><Link className="btn2 !border-white !text-white" href="/cellules">Découvrir les cellules</Link></div></section>
<section className="grid md:grid-cols-3 gap-5 my-10">{[['Sciences Analytiques','Identifier ce qu’un échantillon contient, et en quelle quantité.'],['Chimiométrie','Tirer le maximum d’information des données chimiques.'],['Qualimétrie','Mesurer la qualité : résultat juste, fiable et traçable.']].map(x=><div key={x[0]} className="card"><h2 className="font-bold text-xl text-purple-800">{x[0]}</h2><p className="mt-2">{x[1]}</p></div>)}</section>
<h2 className="text-3xl font-bold mb-4">Nos cinq cellules</h2>
<div className="grid md:grid-cols-5 gap-4 mb-12">{cellules.map(c=><div key={c.n} className="card"><div className="text-3xl">{c.i}</div><h3 className="font-bold my-2">{c.n}</h3><p className="text-sm">{c.d}</p></div>)}</div>
<h2 className="text-3xl font-bold mb-4">Activités & événements</h2><Events/>
<h2 className="text-3xl font-bold my-6">Actualités</h2><News/></div>}
