import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta('Actualités', "Les dernières actualités de l'ISACQ Club à la FST Fès : annonces, formations, événements et résultats du club scientifique de la filière ISACQ.", '/actualites');
import {News} from '@/components/Lists';
export default function P(){return <div><p className="kicker">📰 Actualités</p><h1 className="h2 my-3">Les dernières nouvelles du club</h1><p className="mb-8">Annonces, inscriptions, résultats — tout ce qui bouge au club apparaît ici en premier.</p><News/></div>}
