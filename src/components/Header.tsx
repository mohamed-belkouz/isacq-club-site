import Link from 'next/link';
export default function Header(){return <header className="sticky top-0 z-40 bg-[#2e1065] text-white"><div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-4 items-center justify-between">
<Link href="/" className="font-bold text-xl">🧬 ISACQ CLUB</Link>
<nav className="flex flex-wrap gap-4 text-sm"><Link href="/cellules">Cellules</Link><Link href="/activites">Activités</Link><Link href="/actualites">Actualités</Link><Link href="/bureau">Bureau</Link><Link href="/contact">Contact</Link><Link href="/compte">Mon compte</Link><Link href="/admin">Admin</Link></nav></div></header>}
