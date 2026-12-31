import './globals.css';import Header from '@/components/Header';import Footer from '@/components/Footer';import Fx from '@/components/Fx';
export const metadata={title:'ISACQ Club — Site officiel · FST Fès',description:'Le club scientifique de la filière ISACQ — Ingénierie en Sciences Analytiques et Chimiométrie et Qualimétrie, FST Fès. Think. Create. Innovate.',icons:{icon:[{url:'/favicon.ico'},{url:'/icon.png',type:'image/png',sizes:'512x512'}],apple:'/apple-icon.png'}};
export default function Root({children}:{children:React.ReactNode}){return <html lang="fr"><body><Fx/><Header/><main className="max-w-7xl mx-auto px-5 py-10">{children}</main>
<Footer/></body></html>}
