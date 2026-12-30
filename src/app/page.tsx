import Link from 'next/link';import {cellules} from '@/lib/data';import {Events,News,Members} from '@/components/Lists';
const domaines=[['🧪','Sciences analytiques','Techniques instrumentales, analyses chimiques et caractérisation — le cœur de la filière ISACQ.'],['📊','Chimiométrie & intelligence artificielle','Statistiques, traitement des données et machine learning appliqués aux données analytiques.'],['🎯','Qualimétrie','Contrôle qualité, assurance qualité et optimisation des procédés.'],['💡','Innovation & technologie','Nouvelles applications scientifiques et solutions interdisciplinaires.'],['🌱','Développement personnel','Formations, communication, leadership et entrepreneuriat.'],['💜','L’esprit du club','« One idea. One team. One future. » — une idée qui naît, une équipe qui la porte, un avenir qui se construit, à Fès, pour la filière ISACQ.']];
const formats=[['🎤','Conférences','Des intervenants — enseignants, chercheurs, professionnels — viennent partager un sujet, un parcours, une expertise.'],['📚','Formations','Des sessions ciblées, théoriques et pratiques, pour monter en compétence sur les outils et les méthodes de la filière.'],['🏭','Visites industrielles','Des sorties académiques en entreprise et en laboratoire, au plus près des procédés et des métiers.'],['🤝','Rencontres alumni','Les anciens reviennent raconter l’après-filière : stages, emplois, conseils et retours d’expérience.'],['🎉','Journées d’intégration','Le rendez-vous de la rentrée pour accueillir les nouveaux et créer l’esprit de promotion.'],['💡','Projets collaboratifs','Des initiatives portées par les membres eux-mêmes, en équipe, du premier brouillon à la réalisation.']];
const presidents=[['01','Hamza Slimi','Président du club'],['02','Hanae Brihmat','Présidente du club'],['03','Med Sami Benzaimia','Président du club'],['04','Layla Krouli','Présidente du club'],['05','Ikram Bellaamane','Présidente actuelle · En fonction']];
export default function Home(){return <div className="space-y-16">
<section className="hero hero-full"><img src="/images/hero-isacq.jpg" alt="Laboratoire ISACQ Club" width={1920} height={1080} className="hero-bg"/><div className="hero-veil"/><div className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-[1.5fr_1fr] gap-12 items-center w-full"><div><p className="kicker !text-fuchsia-200">Club officiel · FST Fès · Créé en 2023</p>
<h1 className="text-4xl md:text-6xl font-extrabold my-4 leading-tight">Le club scientifique de la filière ISACQ</h1>
<p className="text-2xl italic text-fuchsia-200">« Think. Create. Innovate. »</p>
<p className="text-lg mt-4 max-w-2xl">ISACQ Club réunit les étudiants en Ingénierie en Sciences Analytiques et Chimiométrie et Qualimétrie autour d’une même idée : apprendre en créant, et créer en équipe. One idea. One team. One future.</p>
<div className="flex gap-3 mt-7 flex-wrap"><Link className="btn" href="/activites">Je m’inscris →</Link><Link className="btn2" href="#club">Découvrir le club</Link></div>
<p className="mt-6 font-bold">🔬 Journée Scientifique — Édition 3 · Amphithéâtre A, FST Fès · avril 2026</p></div>
<div className="text-center"><img src="/images/logo-isacq.png" alt="Logo officiel ISACQ Club" className="floaty w-52 h-52 md:w-64 md:h-64 object-cover rounded-full bg-white mx-auto ring-8 ring-fuchsia-400/40 shadow-[0_0_70px_rgba(217,70,239,.55)]"/>
<div className="grid grid-cols-3 gap-3 mt-6"><div className="stat"><b className="text-2xl block">5</b>Pôles actifs</div><div className="stat"><b className="text-2xl block">3</b>Éditions Journée Scientifique</div><div className="stat"><b className="text-2xl block">900+</b>Abonnés Instagram</div></div></div></div>
</section>
<div className="marquee"><span>{'🧪 Sciences analytiques · 📊 Chimiométrie · 🎯 Qualimétrie · 💡 Innovation · 🤝 Esprit d’équipe · 🔬 Journée Scientifique · 🎓 FST Fès · '.repeat(4)}</span></div>
<section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">{[[2023,'','Année de création'],[5,'','Pôles du club'],[7,'','Membres du bureau'],[3,'','Éditions de la Journée Scientifique'],[35,' + PFE','Modules du cycle ISACQ'],[900,'+','Abonnés sur Instagram']].map(s=><div key={s[2] as string} className="card"><b className="text-4xl text-purple-800 block" data-count={s[0]} data-suffix={s[1]}>0</b><span className="text-sm">{s[2]}</span></div>)}</section>

<section><p className="kicker">👋 Qui sommes-nous</p><h2 className="h2 my-3">Un espace d’échange, d’apprentissage et d’innovation</h2>
<p className="text-lg max-w-4xl">ISACQ Club est un club scientifique et culturel affilié à la Faculté des Sciences et Techniques de Fès, porté par les étudiants de la filière ISACQ. Il rapproche les connaissances théoriques des applications pratiques et des réalités du monde professionnel.</p></section>

<section className="grid md:grid-cols-[1fr_2fr] gap-8 items-center card !p-8">
<img src="/images/ikram-bellaamane-mot-presidente.jpg" alt="Ikram Bellaamane, Présidente" className="rounded-3xl w-full h-80 object-cover object-top"/>
<div><p className="kicker">💬 Mot de la Présidente</p><h2 className="h2 my-3">La parole à notre Présidente</h2>
<blockquote className="text-lg italic space-y-3"><p>« ISACQ, c’est avant tout une communauté unie par le partage, l’innovation et l’ambition. Un espace où les idées prennent vie, les talents s’expriment et chaque initiative nous pousse à aller plus loin. »</p>
<p>« En tant que Présidente, je suis fière de contribuer à cette aventure collective. »</p>
<p>« Que cet espace soit le reflet de notre dynamisme, de nos idées et de notre volonté de construire, d’apprendre et de réussir ensemble. »</p></blockquote>
<p className="mt-4"><b>Ikram Bellaamane</b> — Présidente du Club ISACQ · 2026–2027</p></div></section>

<section><p className="kicker">🔬 Nos domaines</p><h2 className="h2 my-3">Cinq domaines, une même exigence scientifique</h2>
<div className="grid md:grid-cols-3 gap-5">{domaines.map(d=><div key={d[1]} className="card"><div className="text-4xl">{d[0]}</div><h3 className="font-bold text-xl my-2 text-purple-900">{d[1]}</h3><p>{d[2]}</p></div>)}</div></section>

<section id="club"><p className="kicker">🏛️ Le Club</p><h2 className="h2 my-3">ISACQ Club</h2>
<p className="max-w-4xl">Présentation officielle de l’ISACQ Club : son identité, sa mission, sa vision et son histoire. ISACQ CLUB est un club scientifique et culturel affilié à la Faculté des Sciences et Techniques de Fès (FST Fès), porté par les étudiants de la filière Ingénierie en Sciences Analytiques et Chimiométrie et Qualimétrie (ISACQ). Notre club constitue un espace d’échange, d’apprentissage et d’innovation, visant à rapprocher les connaissances théoriques des applications pratiques et des réalités du monde professionnel. À travers une diversité d’activités scientifiques, culturelles et professionnelles, nous encourageons la curiosité intellectuelle, l’esprit d’initiative, la créativité et le travail collaboratif.</p>
<div className="grid md:grid-cols-2 gap-5 mt-6">
<div className="card"><h3 className="font-bold text-xl text-purple-900">Notre mission</h3><p className="mt-2">Promouvoir la culture scientifique et contribuer au développement des compétences techniques, humaines et professionnelles des étudiants, tout en valorisant les sciences analytiques, la chimiométrie et la qualimétrie.</p></div>
<div className="card"><h3 className="font-bold text-xl text-purple-900">Notre vision</h3><p className="mt-2">Devenir une plateforme estudiantine de référence en matière de sciences, d’innovation et de partage des connaissances, en créant des passerelles entre l’université, la recherche scientifique et le secteur industriel.</p></div></div>
<p className="mt-5"><b>Nos formats d’activités :</b> Conférences & journées scientifiques · Formations & ateliers pratiques · Visites industrielles · Rencontres avec des professionnels · Journées d’intégration · Projets collaboratifs</p>
<h3 className="text-2xl font-bold mt-10 mb-5">Notre histoire — le club, année après année</h3>
<div className="timeline">
<div><b className="text-fuchsia-700">2023 · Naissance</b><h4 className="font-bold text-lg">Création du club — EST. 2023</h4><p>Des étudiants de la filière ISACQ fondent le club pour créer un espace scientifique et culturel propre à leur filière. En décembre, la première édition de la Journée Scientifique réunit déjà la communauté à l’Amphithéâtre F.</p></div>
<div><b className="text-fuchsia-700">2025 · Confirmation</b><h4 className="font-bold text-lg">Deuxième Journée Scientifique</h4><p>Le 12 avril 2025, la deuxième édition investit l’Amphithéâtre B. Le club multiplie formations, visites et collaborations avec les autres clubs de la faculté.</p></div>
<div><b className="text-fuchsia-700">2025 · Rayonnement</b><h4 className="font-bold text-lg">🏆 SPARKs : un président du club primé au Maroc et dans le monde arabe</h4><p>Med Sami Benzaimia, président du club, porte avec son équipe la junior entreprise SPARKs — née d’une idée de projet de chimiométrie — au sommet du Company Program d’INJAZ Al-Maghrib : Best Junior Company à Fès, Prix Al Mada de la meilleure junior entreprise du Maroc, et Prix I-TECH d’inwi. L’aventure se poursuit en Égypte, où SPARKs est finaliste de l’INJAZ Al-Arab YEC et remporte le Starbucks Sustainability in Action Award.</p></div>
<div><b className="text-fuchsia-700">2026 · Expansion</b><h4 className="font-bold text-lg">Troisième édition & nouvelle équipe</h4><p>Le 18 avril 2026, la troisième Journée Scientifique — autour de la chimiométrie et de l’intelligence artificielle — se tient à l’Amphithéâtre A. À la rentrée, un nouveau bureau prend le relais, accueille les nouveaux étudiants lors de la Journée d’Intégration du 3 octobre et retrouve les anciens au Alumni Meeting du 11 octobre.</p></div>
</div></section>

<section><p className="kicker">💜 L’esprit du club</p><h2 className="h2 my-3">Ce qui nous fait vibrer</h2>
<p className="max-w-4xl">ISACQ Club est né d’une conviction simple : on n’apprend jamais mieux la science qu’en la vivant. Derrière chaque analyse, il y a une question ; derrière chaque donnée, une décision ; derrière chaque projet, une équipe. Le club est l’endroit où les étudiants de la filière transforment leurs cours en expériences, leurs idées en projets, et leurs rencontres en amitiés durables.</p>
<div className="grid md:grid-cols-3 gap-5 mt-6">{[['🧠','Think','Penser d’abord : comprendre le problème, interroger les données, chercher le sens avant la réponse.'],['🛠️','Create','Créer ensuite : des événements, des projets, des supports — et des souvenirs qui comptent autant que les compétences.'],['🚀','Innovate','Innover toujours : de la chimiométrie à l’intelligence artificielle, la filière avance — et le club avance avec elle.']].map(x=><div key={x[1]} className="card text-center"><div className="text-4xl">{x[0]}</div><h3 className="font-bold text-2xl my-2">{x[1]}</h3><p>{x[2]}</p></div>)}</div>
<p className="text-center italic mt-5">« One idea. One team. One future. » — Devise historique du club : « Ici l’élite · هنا النخبة »</p></section>

<section id="filiere"><p className="kicker">🎓 Découvrir le cycle</p><h2 className="h2 my-3">La Filière ISACQ</h2>
<div className="grid md:grid-cols-2 gap-8 items-center"><div>
<p>Ingénierie en Sciences Analytiques et Chimiométrie et Qualimétrie : ce que l’on étudie dans ce cycle d’ingénieur, à quoi il prépare, et pourquoi il passionne.</p>
<h3 className="font-bold text-xl mt-5">Former les ingénieurs de la mesure et de la donnée</h3>
<p className="mt-2">La filière ISACQ forme des ingénieurs capables de mesurer, analyser et garantir la qualité. Le cycle ingénieur dure trois années (six semestres) : cinq semestres d’enseignements — sept modules de 48 h par semestre, 35 modules — puis un semestre entier consacré au Projet de Fin d’Études. Il débouche sur le Diplôme d’Ingénieur d’État, au sein du Département de Chimie de la FST de Fès. Coordonnateur de la filière : <b>Taoufiq Saffaj</b>.</p></div>
<img src="/images/fond-filiere.jpg" alt="La filière ISACQ" className="rounded-3xl w-full h-80 object-cover shadow-xl"/></div>
<div className="grid md:grid-cols-3 gap-5 mt-6">{[['🧪','Analyser','Identifier et quantifier les substances avec les techniques instrumentales de référence — chromatographie, spectroscopie, méthodes électrochimiques.'],['📊','Traiter les données','Exploiter les mesures avec la chimiométrie : statistiques, plans d’expériences, traitement du signal, Machine Learning et Deep Learning.'],['🎯','Garantir la qualité','Mettre en place le contrôle et l’assurance qualité : normes, validation de méthodes, métrologie et QHSE.']].map(x=><div key={x[1]} className="card"><div className="text-4xl">{x[0]}</div><h3 className="font-bold text-xl my-2">{x[1]}</h3><p>{x[2]}</p></div>)}</div></section>

<section><p className="kicker">🔬 Événement phare</p><h2 className="h2 my-3">Journée Scientifique</h2>
<p className="max-w-4xl">Le grand rendez-vous annuel de l’ISACQ Club : une journée de conférences et d’échanges autour des sciences analytiques, déjà déclinée en trois éditions. Elle réunit, le temps d’une journée, la communauté de la filière autour de conférences, de présentations et d’échanges avec des enseignants, des chercheurs et des professionnels.</p>
<div className="grid md:grid-cols-3 gap-5 mt-6">
<div className="card"><img src="/images/vignette-journee-scientifique.jpg" className="rounded-xl h-40 w-full object-cover mb-3" alt=""/><b className="text-fuchsia-700">Édition 1 · 9 décembre 2023</b><h3 className="font-bold text-lg">La première</h3><p>Amphithéâtre F, FST Fès. Quelques mois après la création du club, la première Journée Scientifique pose les fondations.</p></div>
<div className="card"><img src="/images/photo-js-table-ronde-2025.jpg" className="rounded-xl h-40 w-full object-cover mb-3" alt=""/><b className="text-fuchsia-700">Édition 2 · 12 avril 2025</b><h3 className="font-bold text-lg">La confirmation</h3><p>Amphithéâtre B, FST Fès. La deuxième édition confirme le rendez-vous et élargit le public.</p></div>
<div className="card"><img src="/images/photo-js3-2026.jpg" className="rounded-xl h-40 w-full object-cover mb-3" alt=""/><b className="text-fuchsia-700">Édition 3 · 18 avril 2026</b><h3 className="font-bold text-lg">Chimiométrie & Intelligence Artificielle</h3><p>Amphithéâtre A, FST Fès. La troisième édition — le « Science Day » du club. La quatrième édition se prépare avec le bureau 2026–2027.</p></div></div></section>

<section><p className="kicker">🎉 La vie du club</p><h2 className="h2 my-3">Événements & Activités</h2>
<p className="mb-6">Formations, rencontres, visites et journées d’intégration : le calendrier des activités qui rythment l’année de l’ISACQ Club. Les inscriptions sont ouvertes — ne ratez pas le prochain rendez-vous.</p>
<Events/>
<div className="grid md:grid-cols-3 gap-5 mt-8">
<div className="card"><img src="/images/vignette-alumni-meeting.jpg" className="rounded-xl h-36 w-full object-cover mb-3" alt=""/><b>11 octobre 2026</b><h3 className="font-bold">🤝 Alumni Meeting</h3><p>Retrouvailles avec les anciens du club — Hamza Slimi, Hanae Brihmat, Med Sami Benzaimia et Yassine Ait Tasskourt.</p></div>
<div className="card"><img src="/images/vignette-journee-integration.jpg" className="rounded-xl h-36 w-full object-cover mb-3" alt=""/><b>3 octobre 2026</b><h3 className="font-bold">🎉 Journée d’Intégration</h3><p>Jeux, challenges et moments de partage : la journée qui accueille les nouveaux étudiants.</p></div>
<div className="card"><img src="/images/vignette-visites-industrielles.jpg" className="rounded-xl h-36 w-full object-cover mb-3" alt=""/><b>Visites académiques</b><h3 className="font-bold">🏭 Visites industrielles</h3><p>Des sorties au cœur des entreprises et des laboratoires — notamment Pharma 5 et Firmatech.</p></div></div>
<h3 className="text-2xl font-bold mt-10 mb-5">Six manières de faire vivre le club</h3>
<div className="grid md:grid-cols-3 gap-5">{formats.map(f=><div key={f[1]} className="card"><div className="text-3xl">{f[0]}</div><h4 className="font-bold text-lg my-1">{f[1]}</h4><p className="text-sm">{f[2]}</p></div>)}</div>
<p className="mt-5">📅 Le programme des prochaines activités est annoncé sur notre page Instagram <a className="underline font-bold text-purple-800" href="https://www.instagram.com/isacqclub" target="_blank" rel="noreferrer">@isacqclub</a>.</p></section>

<section><p className="kicker">📰 Actualités</p><h2 className="h2 my-3">Les dernières nouvelles du club</h2><p className="mb-6">Annonces, inscriptions, résultats — tout ce qui bouge au club apparaît ici en premier.</p><News/></section>

<section><p className="kicker">👥 Bureau 2026–2027</p><h2 className="h2 my-3">L’équipe qui conduit le club cette année</h2>
<p className="mb-6">Sept membres, cinq pôles, une présidence. Élue pour l’année universitaire 2026–2027, elle anime les cinq pôles du club et prépare la quatrième édition de la Journée Scientifique.</p>
<Members/>
<h3 className="text-2xl font-bold mt-10 mb-5">La lignée — les président·e·s du club</h3>
<div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">{presidents.map(p=><div key={p[0]} className="card text-center"><b className="text-3xl text-fuchsia-600">{p[0]}</b><p className="font-bold mt-2">{p[1]}</p><p className="text-sm opacity-70">{p[2]}</p></div>)}</div></section>

<section><p className="kicker">🧩 L’organisation</p><h2 className="h2 my-3">Les Pôles</h2>
<p className="mb-6">Cinq pôles complémentaires portent l’ensemble des activités du club. Chacun est conduit par un membre du bureau et ouvert aux étudiants qui souhaitent s’y investir.</p>
<div className="grid md:grid-cols-3 gap-5">{cellules.map(c=><div key={c.n} className="card"><div className="text-4xl">{c.i}</div><h3 className="font-bold text-xl my-2">{c.n}</h3><p className="text-sm">{c.d}</p><p className="mt-3 font-bold text-purple-800">{c.resp}</p><p className="text-xs opacity-70">Responsable du pôle</p></div>)}
<div className="card !bg-[#2e1065] text-white"><div className="text-4xl">🚀</div><h3 className="font-bold text-xl my-2">Rejoindre un pôle</h3><p className="text-sm">Les pôles accueillent de nouveaux membres chaque année. Dites-nous celui qui vous attire via la page Contact.</p><Link href="/contact" className="btn mt-4">Nous contacter</Link></div></div></section>

<section><p className="kicker">📸 Photos réelles</p><h2 className="h2 my-3">Le club en vrai, à la FST Fès</h2>
<p className="mb-6">Des moments capturés lors de nos activités — photos : <a className="underline font-bold text-purple-800" href="https://www.instagram.com/isacqclub" target="_blank" rel="noreferrer">@isacqclub</a> sur Instagram.</p>
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 gal">
<img src="/images/photo-js3-2026.jpg" alt="Journée Scientifique 2026"/><img src="/images/photo-js-table-ronde-2025.jpg" alt="Table ronde 2025"/>
<img src="/images/photo-visite-pharma5-2024.jpg" alt="Visite Pharma 5"/><img src="/images/photo-action-sociale-retraite-2025.jpg" alt="Action sociale 2025"/>
<img src="/images/fond-club.jpg" alt="Le club"/><img src="/images/fond-galerie-instruments.jpg" alt="Instruments de laboratoire"/>
<img src="/images/vignette-formation-excel.jpg" alt="Formation Excel"/><img src="/images/vignette-journee-integration.jpg" alt="Journée d’intégration"/></div></section>

<section><p className="kicker">🤝 Collaborations</p><h2 className="h2 my-3">Partenaires</h2>
<p className="mb-6">Le club avance en réseau : collaborations avec les clubs et associations de la faculté, et partenariats avec les entreprises et institutions qui croient en la filière.</p>
<div className="grid md:grid-cols-4 gap-5">{[['Club IAA','Le club de la filière Industries Agro-Alimentaires de la FST de Fès, partenaire d’activités communes entre filières voisines.'],['SICOM','Association étudiante avec laquelle le club a partagé des rendez-vous et des initiatives communes.'],['Club SPACE','Club étudiant de la faculté, compagnon de route des événements inter-clubs.'],['ACM-W','Chapitre étudiant dédié à l’informatique et aux femmes dans les sciences, croisé lors d’initiatives communes.']].map(p=><div key={p[0]} className="card"><h3 className="font-bold text-lg">{p[0]}</h3><p className="text-sm mt-2">{p[1]}</p></div>)}</div>
<div className="card mt-6"><h3 className="font-bold text-xl">Devenir partenaire du club</h3><p className="mt-2">🤝 Soutenir l’ISACQ Club, c’est s’associer à la formation des futurs ingénieurs analystes du Maroc : visibilité lors de la Journée Scientifique et des activités du club, rencontre directe avec les étudiants de la filière, et présence sur les supports officiels du club. Le dossier de partenariat officiel est en cours de finalisation par le pôle Sponsoring & Trésorerie.</p><p className="mt-3 font-bold"><a className="text-purple-800 underline" href="mailto:clubisacq@gmail.com">clubisacq@gmail.com</a></p></div></section>

<section className="hero p-10 text-center"><p className="kicker !text-fuchsia-200">🚀 Rejoindre l’aventure</p>
<h2 className="text-3xl md:text-5xl font-extrabold my-4">Une idée, une équipe, un avenir</h2>
<p className="max-w-2xl mx-auto">Étudiant·e à la FST de Fès ? Rejoignez un pôle, proposez un projet, ou participez simplement à la prochaine activité du club.</p>
<Link href="/contact" className="btn mt-7">Nous contacter</Link></section>
</div>}
