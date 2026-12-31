import Link from 'next/link';
import Social from '@/components/Social';

const WA = 'https://chat.whatsapp.com/C0DWdga2loGDlAdWoZ1ein';

const cols: { title: string; links: [string, string][] }[] = [
  {
    title: 'Le Club',
    links: [
      ['Présentation & histoire', '/#club'],
      ['Bureau 2026–2027', '/bureau'],
      ['Les pôles', '/cellules'],
      ['Actualités', '/actualites'],
    ],
  },
  {
    title: 'La Filière',
    links: [
      ['Découvrir ISACQ', '/#filiere'],
      ['Sciences analytiques', '/#filiere'],
      ['Chimiométrie & IA', '/#filiere'],
      ['Qualimétrie', '/#filiere'],
    ],
  },
  {
    title: 'Activités',
    links: [
      ['Événements & activités', '/activites'],
      ["S'inscrire à un événement", '/activites'],
      ['Nous contacter', '/contact'],
      ['Mon espace', '/compte'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer-premium">
      <div className="footer-glow footer-glow-a" aria-hidden="true" />
      <div className="footer-glow footer-glow-b" aria-hidden="true" />
      <div className="footer-inner">
        {/* CTA band */}
        <div className="footer-cta">
          <div>
            <p className="footer-cta-kicker">Rejoindre le club</p>
            <h2 className="footer-cta-title">One idea. One team. One future.</h2>
            <p className="footer-cta-text">
              Rejoins la communauté ISACQ Club : formations, journées scientifiques,
              visites et projets, tout au long de l&apos;année à la FST Fès.
            </p>
          </div>
          <div className="footer-cta-actions">
            <a className="footer-btn footer-btn-light" href={WA} target="_blank" rel="noreferrer">
              Rejoindre sur WhatsApp
            </a>
            <Link className="footer-btn footer-btn-ghost" href="/contact">
              Nous écrire
            </Link>
          </div>
        </div>

        {/* Main grid */}
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-brand-link" aria-label="ISACQ Club — accueil">
              <img src="/images/logo-isacq.png" alt="Logo officiel ISACQ Club" className="footer-logo" />
              <span>
                <span className="footer-brand-name">ISACQ CLUB</span>
                <span className="footer-brand-sub">FST Fès · Créé en 2023</span>
              </span>
            </Link>
            <p className="footer-slogan">« Think. Create. Innovate. »</p>
            <p className="footer-brand-text">
              Le club scientifique de la filière Ingénierie en Sciences Analytiques
              et Chimiométrie et Qualimétrie.
            </p>
            <Social className="footer-social" />
          </div>

          {cols.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={col.title}>
              <h3 className="footer-col-title">{col.title}</h3>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="footer-col footer-contact">
            <h3 className="footer-col-title">Contact</h3>
            <p>
              Faculté des Sciences et Techniques de Fès
              <br />
              Université Sidi Mohamed Ben Abdellah
            </p>
            <p>
              <a href="mailto:clubisacq@gmail.com">clubisacq@gmail.com</a>
            </p>
            <p>
              <a href="https://www.instagram.com/isacqclub" target="_blank" rel="noreferrer">
                Instagram @isacqclub
              </a>
              <br />
              <a href="https://www.tiktok.com/@isacq.club" target="_blank" rel="noreferrer">
                TikTok @isacq.club
              </a>
              <br />
              <a href={WA} target="_blank" rel="noreferrer">
                Groupe WhatsApp du club
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ISACQ Club — FST Fès. Site par BELKOUZ Mohamed.</p>
          <p className="footer-bottom-links">
            <Link href="/compte">Mon espace</Link>
            <span aria-hidden="true">·</span>
            <Link href="/admin">Admin</Link>
            <span aria-hidden="true">·</span>
            <Link href="/contact">Contact</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
