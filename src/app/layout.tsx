import './globals.css';import Header from '@/components/Header';
export const metadata={title:'ISACQ Club — FST Fès',description:'Club des élèves ingénieurs ISACQ : Sciences Analytiques, Chimiométrie et Qualimétrie'};
export default function Root({children}:{children:React.ReactNode}){return <html lang="fr"><body><Header/><main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
<footer className="bg-[#2e1065] text-white mt-16"><div className="max-w-6xl mx-auto px-4 py-8 flex flex-wrap justify-between gap-4"><div><b>ISACQ CLUB</b><p className="text-sm opacity-80">Cycle d’ingénieur ISACQ · FST Fès</p></div><div className="text-sm">📍 FST Fès · Instagram @isacqclub<p>par BELKOUZ Mohamed</p></div></div></footer></body></html>}
